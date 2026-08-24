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

#创建ods层
spark.sql("CREATE TABLE IF NOT EXISTS ods_songs AS SELECT * FROM wyy.songs")
spark.sql("CREATE TABLE IF NOT EXISTS ods_userinfo AS SELECT * FROM wyy.userinfo")

#创建dwd层
#1. 分析不同年龄段（age）和性别（sex）的用户对不同类型音乐（favorite_type）的偏好
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dwd_user_music_preference AS
SELECT u.age, u.sex, u.favorite_type, SUM(s.play_count) as total_play_count
FROM userinfo u
JOIN songs s ON u.id = s.id
GROUP BY u.age, u.sex, u.favorite_type
""")
result.show()
#2. 探索VIP等级（viplevel）是否与favorite_type相关
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dwd_vip_music_preference AS
SELECT u.viplevel, u.favorite_type, COUNT(*) as preference_count
FROM userinfo u
JOIN songs s ON u.id = s.id
GROUP BY u.viplevel, u.favorite_type
""")
result.show()
#3. 使用creation_date来可视化音乐流行度随时间的变化趋势
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dwd_music_trend AS
SELECT 
    creation_date, 
    category, 
    SUM(play_count) AS total_play_count
FROM songs
GROUP BY creation_date, category
ORDER BY creation_date
""")
result.show()
#4. 根据play_count、favorite_count、forward_count和comment_count的变化，最受到关注的歌单
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dwd_popular_playlists AS
SELECT *
FROM songs
ORDER BY play_count DESC, favorite_count DESC, forward_count DESC, comment_count DESC
""")
result.show()
#5. 检查playlist_length与用户互动指标之间的关联
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dwd_playlist_interaction AS
SELECT playlist_length, AVG(play_count) as avg_play_count, AVG(favorite_count) as avg_favorite_count,
       AVG(forward_count) as avg_forward_count, AVG(comment_count) as avg_comment_count
FROM songs
GROUP BY playlist_length
""")
result.show()
#6. 使用district来分析不同地区用户对不同类型音乐的偏好
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dwd_district_music_preference AS
SELECT u.district, u.favorite_type, SUM(s.play_count) as total_play_count
FROM userinfo u
JOIN songs s ON u.id = s.id
GROUP BY u.district, u.favorite_type
""")
result.show()
#7. 不同类型歌单category数量对比
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dwd_category_counts AS
SELECT category, COUNT(*) as count
FROM songs
GROUP BY category
""")
result.show()
#8. 统计2024年创建的歌单数量
# result=spark.sql("""
# CREATE TABLE IF NOT EXISTS dwd_songs_created_2024 AS
# SELECT COUNT(*) as songs
# FROM songs
# WHERE creation_date LIKE '%2024%'
# """)
# result.show()
#9. 预测2025年最流行的数据类型历史趋势表
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dwd_trend_data AS 
SELECT YEAR(to_date(creation_date, 'yyyy-MM-dd')) as year, category, SUM(play_count) 
as total_play_count FROM songs 
GROUP BY YEAR(to_date(creation_date, 'yyyy-MM-dd')), category ORDER BY year, category
""")
result.show()


#创建dws层
# 1.查询不同年龄段（age）和性别（sex）的用户喜欢的前10个音乐类型（favorite_type）并建表。
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_age_sex_music_top10 AS
WITH user_preferences AS (
    SELECT u.age, u.sex, u.favorite_type, COUNT(*) as preference_count
    FROM userinfo u
    GROUP BY u.age, u.sex, u.favorite_type
)
SELECT age, sex, favorite_type, preference_count
FROM (
    SELECT *, ROW_NUMBER() OVER (PARTITION BY age, sex ORDER BY preference_count DESC) as rn
    FROM user_preferences
) t
WHERE rn <= 10
""")
result.show()
# 2. 查询不同VIP等级（viplevel）喜欢的音乐类型favorite_type并建表
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_vip_music_preference AS
WITH vip_preferences AS (
    SELECT u.viplevel, u.favorite_type, COUNT(*) as preference_count
    FROM userinfo u
    GROUP BY u.viplevel, u.favorite_type
)
SELECT viplevel, favorite_type, preference_count
FROM vip_preferences
""")
result.show()
# 3. 查询不同日期creation_date的音乐类型category的播放量
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_daily_music_trend AS
SELECT 
    creation_date, 
    category, 
    SUM(total_play_count) AS total_play_count
FROM dwd_music_trend
GROUP BY creation_date, category
ORDER BY creation_date
""")
result.show()
# 4. 根据play_count、favorite_count、forward_count和comment_count的变化，获取前20受到关注的歌单并建表
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_popular_playlists_top20 AS
SELECT *
FROM (
    SELECT *, 
           ROW_NUMBER() OVER (ORDER BY play_count DESC, favorite_count DESC, forward_count DESC, comment_count DESC) as rn
    FROM dwd_popular_playlists
) t
WHERE rn <= 20
""")
result.show()
# 5. 查询前20的playlist_length和avg_play_count 、avg_favorite_count、avg_forward_count 、avg_comment_count 的表现，vg_play_count 、avg_favorite_count、avg_forward_count 、avg_comment_count都保留两位小数，并建表
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_playlist_interaction_top20 AS
SELECT 
    playlist_length, 
    ROUND(avg_play_count, 2) as avg_play_count, 
    ROUND(avg_favorite_count, 2) as avg_favorite_count,
    ROUND(avg_forward_count, 2) as avg_forward_count, 
    ROUND(avg_comment_count, 2) as avg_comment_count
FROM dwd_playlist_interaction
ORDER BY playlist_length
LIMIT 20
""")
result.show()
# 6. 查询不同地区用户对不同类型音乐的偏好并建表
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_district_music_preference AS
WITH district_preferences AS (
    SELECT u.district, u.favorite_type, COUNT(*) as preference_count
    FROM userinfo u
    GROUP BY u.district, u.favorite_type
)
SELECT district, favorite_type, preference_count
FROM district_preferences
""")
result.show()
# 7. 查询不同类型歌单category数量并建表
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_category_counts AS
SELECT category, count
FROM dwd_category_counts
""")
result.show()
# 8. 展示2024年创建的歌单数量，例如：‘93397’
# SELECT COUNT(*) as songs FROM songs WHERE creation_date LIKE '%2024%'
# 9. 预测2025年最流行的数据类型,例如‘流行’
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_predicted_trend_2025 AS
SELECT category, SUM(total_play_count) as total_play_count
FROM dwd_trend_data
WHERE year = 2024
GROUP BY category
ORDER BY total_play_count DESC
LIMIT 1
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
    "songs",
    "userinfo",
    "ods_songs",
    "ods_userinfo",
    "dwd_user_music_preference",
    "dwd_vip_music_preference",
    "dwd_music_trend",
    "dwd_popular_playlists",
    "dwd_playlist_interaction",
    "dwd_district_music_preference",
    "dwd_category_counts",
    "dwd_trend_data",
    "dws_age_sex_music_top10",
    "dws_vip_music_preference",
    "dws_daily_music_trend",
    "dws_popular_playlists_top20",
    "dws_playlist_interaction_top20",
    "dws_district_music_preference",
    "dws_category_counts",
    "dws_predicted_trend_2025"
]

for table in tables_to_transfer:
    df = spark.sql(f"SELECT * FROM {table}")
    write_to_mysql(df, table)

# 停止SparkSession
spark.stop()