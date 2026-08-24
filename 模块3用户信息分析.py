from pyspark.sql import SparkSession
# 创建SparkSession
spark = SparkSession.builder.appName('smart_fina') \
    .master("local[*]")\
    .config("spark.sql.shuffle.partitions", "4") \
    .config("hive.metastore.uris", "thrift://localhost:9083") \
    .config("spark.jars", "/usr/local/apache-hive-3.1.3-bin/lib/mysql-connector-j-8.0.33.jar") \
    .enableHiveSupport()\
    .getOrCreate()
spark.sql("show databases").show()
spark.sql("use wyy")
#创建dwd层
#分析用户性别与账号等级的关系
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dwd_sex_vs_accountlevel AS
SELECT sex, accountlevel, COUNT(*) as user_count
FROM ods_userinfo
GROUP BY sex, accountlevel
""")
result.show()
#用户等级、用户累计听歌与VIP的关系
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dwd_user_level_frequency_vip_relation
STORED AS PARQUET
AS
SELECT 
    userid, 
    accountlevel, 
    viplevel, 
    SUM(frequency) as total_play_count
FROM ods_userinfo
GROUP BY 
    userid, 
    accountlevel, 
    viplevel
""")
result.show()
#判断用户活跃程度
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dwd_user_activity_score AS
SELECT userid,
       (eventcount * 0.2 + followcount * 0.2 + fans * 0.2 + frequency * 0.1 + creation * 0.1 + collection * 0.2) as activity_score
FROM ods_userinfo
""")
result.show()


#建立dws层
#分析各用户性别的账号等级的占比（男：1 女： 2 未知:0）
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_sex_vs_accountlevel_ratio AS
WITH total_counts AS (
    SELECT 
        sex, 
        SUM(user_count) as total_user_count
    FROM dwd_sex_vs_accountlevel
    GROUP BY sex
)
SELECT 
    a.sex,
    a.accountlevel,
    a.user_count,
    ROUND((a.user_count / t.total_user_count), 2) as ratio 
FROM dwd_sex_vs_accountlevel a
JOIN total_counts t ON a.sex = t.sex
""")
result.show()
#查询VIP用户地区分布
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_vip_users_district_distribution AS
SELECT district, COUNT(DISTINCT userid) as vip_user_count
FROM ods_userinfo
WHERE viplevel > 0
GROUP BY district
""")
result.show()
#两大社交网络（抖音、新浪微博）用户数量对比
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_social_network_user_counts AS
SELECT socialnetworks, COUNT(DISTINCT userid) as user_count
FROM ods_userinfo
WHERE socialnetworks IN ('抖音', '新浪微博')
GROUP BY socialnetworks
""")
result.show()
#用户等级、用户累计听歌与vip的关系（0-11级vip用户的账号等级分布、用户累计听歌量分布）
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_user_level_playcount_vip_distribution AS
SELECT 
    viplevel,
    accountlevel,
    COUNT(*) as user_count,
    SUM(total_play_count) as total_play_count
FROM dwd_user_level_frequency_vip_relation
WHERE viplevel BETWEEN 0 AND 11
GROUP BY viplevel, accountlevel
""")
result.show()
#用户性别与累计听歌数的关系
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_sex_vs_total_playcount
STORED AS PARQUET
AS
SELECT
    sex,
    SUM(frequency) as total_play_count
FROM ods_userinfo
GROUP BY sex
""")
result.show()
#查询用户喜欢的各类型歌曲的人数
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_favorite_song_category_user_counts AS
SELECT favorite_type, COUNT(DISTINCT userid) as user_count
FROM ods_userinfo
GROUP BY favorite_type
""")
result.show()
#累计听歌、收藏、创建、动态数与用户年龄的关系
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_activity_vs_age AS
SELECT age,
       SUM(frequency) as total_play_count,
       SUM(collection) as total_collection,
       SUM(creation) as total_creation,
       SUM(eventcount) as total_eventcount
FROM ods_userinfo
GROUP BY age
""")
result.show()
#根据动态数、关注数、粉丝数、累计听歌数、创建歌单数、收藏歌单判断用户活跃程度,排出前20名最活跃的用户并建表
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_top_20_active_users AS
SELECT 
    userid,
    activity_score
FROM dwd_user_activity_score
ORDER BY activity_score DESC
LIMIT 20
""")
result.show()


jdbc_url = "jdbc:mysql://192.168.200.129/wyy"
connection_properties = {
    "user": "hadoop",
    "password": "hadoop",
    "driver": "com.mysql.cj.jdbc.Driver"
}
def write_to_mysql(df, table_name):
    df.write.jdbc(url=jdbc_url, table=table_name, mode="overwrite", properties=connection_properties)
# 读取并传输所有需要的表
tables_to_transfer = [
    "dwd_sex_vs_accountlevel",
    "dwd_user_level_frequency_vip_relation",
    "dwd_user_activity_score",
    "dws_sex_vs_accountlevel_ratio",
    "dws_vip_users_district_distribution",
    "dws_user_level_playcount_vip_distribution",
    "dws_sex_vs_total_playcount",
    "dws_favorite_song_category_user_counts",
    "dws_activity_vs_age",
    "dws_top_20_active_users",
    "dws_social_network_user_counts",
 ]

for table in tables_to_transfer:
    df = spark.sql(f"SELECT * FROM {table}")
    write_to_mysql(df, table)

# 停止SparkSession
spark.stop()