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
#分析歌单播放次数与歌单长度之间的关系
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dwd_playlist_length_vs_play_count AS
SELECT playlist_length, SUM(play_count) as total_play_count, COUNT(*) as playlist_count
FROM songs
GROUP BY playlist_length;
""")
result.show()
#分析不同类型的歌单播放次数
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dwd_category_vs_play_count AS
SELECT category, SUM(play_count) as total_play_count
FROM songs
GROUP BY category;
""")
result.show()
#分析不同类型歌单的评论数量
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dwd_category_vs_comment_count AS
SELECT category, SUM(comment_count) as total_comment_count
FROM songs
GROUP BY category;
""")
result.show()
#分析不同类型歌单的播放量、收藏量、转发量和评论量
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dwd_category_vs_interactions AS
SELECT category, AVG(play_count) as avg_play_count, AVG(favorite_count) as avg_favorite_count,
       AVG(forward_count) as avg_forward_count, AVG(comment_count) as avg_comment_count
FROM songs
GROUP BY category;
""")
result.show()
#分析不同创建时间的歌单的播放量、收藏量、转发量和评论量
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dwd_creation_date_vs_interactions AS
SELECT creation_date, AVG(play_count) as avg_play_count, AVG(favorite_count) as avg_favorite_count,
       AVG(forward_count) as avg_forward_count, AVG(comment_count) as avg_comment_count
FROM songs
GROUP BY creation_date;
""")
result.show()
#统计歌单长度的分布情况
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dwd_playlist_length_distribution AS
SELECT playlist_length, COUNT(*) as playlist_count
FROM songs
GROUP BY playlist_length;
""")
result.show()
#统计歌单创建时间的分布情况
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dwd_creation_date_distribution AS
SELECT creation_date, COUNT(*) as playlist_count
FROM songs
GROUP BY creation_date;
""")
result.show()
#分析歌单名称与其收藏量之间的关系
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dwd_playlist_name_vs_favorite_count AS
SELECT name, favorite_count
FROM songs;
""")
result.show()

#创建dws层
#1. 查询前20长的歌单长度playlist_length的歌单播放次数
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_top_20_longest_playlists AS
SELECT playlist_length, total_play_count, playlist_count
FROM dwd_playlist_length_vs_play_count
ORDER BY playlist_length DESC
LIMIT 20;
""")
result.show()
#2. 查询不同类型歌单的总播放量
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_category_total_play_counts AS
SELECT category, SUM(total_play_count) as total_play_count
FROM dwd_category_vs_play_count
GROUP BY category;
""")
result.show()
#3. 查询不同类型歌单的总评论数
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_category_total_comment_counts AS
SELECT category, SUM(total_comment_count) as total_comment_count
FROM dwd_category_vs_comment_count
GROUP BY category;
""")
result.show()
#4. 查询不同类型歌单的播放量、收藏量、转发量和评论量，保留两位小数
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_category_interactions_decimal
USING parquet
AS
SELECT 
    category,
    ROUND(avg_play_count, 2) as avg_play_count,
    ROUND(avg_favorite_count, 2) as avg_favorite_count,
    ROUND(avg_forward_count, 2) as avg_forward_count,
    ROUND(avg_comment_count, 2) as avg_comment_count
FROM dwd_category_vs_interactions;
""")
result.show()
#5. 查询每年创建（2013-2024）的歌单的播放量、收藏量、转发量和评论量，保留两位小数
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_yearly_interactions_decimal
USING parquet
AS
SELECT 
    YEAR(to_timestamp(creation_date, 'yyyy/M/d')) as year,
    ROUND(AVG(avg_play_count), 2) as avg_play_count,
    ROUND(AVG(avg_favorite_count), 2) as avg_favorite_count,
    ROUND(AVG(avg_forward_count), 2) as avg_forward_count,
    ROUND(AVG(avg_comment_count), 2) as avg_comment_count
FROM dwd_creation_date_vs_interactions
WHERE creation_date BETWEEN '2013/01/01' AND '2024/12/31'
GROUP BY YEAR(to_timestamp(creation_date, 'yyyy/M/d'))
ORDER BY year;
""")
result.show()
#6. 查询歌单的长度前10
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_top_10_playlist_lengths AS
SELECT playlist_length, playlist_count
FROM dwd_playlist_length_distribution
ORDER BY playlist_length DESC
LIMIT 10;
""")
result.show()
#7. 查询歌单的创建时间分布（2013-2024）
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_playlist_creation_date_distribution
USING parquet
AS
SELECT 
    YEAR(to_timestamp(creation_date, 'yyyy/M/d')) as year,
    SUM(playlist_count) as total_playlists
FROM dwd_creation_date_distribution
WHERE creation_date BETWEEN '2013/01/01' AND '2024/12/31'
GROUP BY YEAR(to_timestamp(creation_date, 'yyyy/M/d'))
ORDER BY year;
""")
result.show()
#8. 展示歌单收藏量前30的歌单名称（词云图）
result=spark.sql("""
CREATE TABLE IF NOT EXISTS dws_top_30_favorites_playlists AS
SELECT name, favorite_count
FROM dwd_playlist_name_vs_favorite_count
ORDER BY favorite_count DESC
LIMIT 30;
""")
result.show()
#文字部分
# 总歌单数：SELECT COUNT(*) FROM songs
# 2024年歌单占比：SELECT COUNT(*) FROM songs WHERE creation_date LIKE '%2024%' / (SELECT COUNT(*) FROM songs)
# 2023-2024歌单总评论数：SELECT SUM(comment_count) FROM songs WHERE creation_date BETWEEN '2023-01-01' AND '2024-12-31'
# 2024歌单评论占比：SELECT SUM(comment_count) FROM songs WHERE creation_date LIKE '%2024%' / (SELECT SUM(comment_count) FROM songs)
# 最流行的歌单类型：SELECT category, SUM(play_count) FROM songs GROUP BY category ORDER BY SUM(play_count) DESC LIMIT 1
# 最流行的歌单类型数量占比：SELECT category, COUNT(*) FROM songs GROUP BY category ORDER BY COUNT(*) DESC LIMIT 1
#总歌单数
# result=spark.sql("""CREATE TABLE IF NOT EXISTS dws_total_playlist_count AS
# SELECT COUNT(*) as total_playlists
# FROM songs""")
# result.show()
# #2024年歌单占比
# result=spark.sql("""CREATE TABLE IF NOT EXISTS dws_playlist_ratio_2024 AS
# SELECT
#     (CAST(COUNT(CASE WHEN creation_date LIKE '2024%' THEN 1 ELSE NULL END) AS FLOAT) / COUNT(*)) as ratio_2024
# FROM songs;
# """)
# result.show()
# #2013-2024歌单总评论数
# result=spark.sql("""CREATE TABLE IF NOT EXISTS dws_total_comments_2023_2024 AS
# SELECT SUM(comment_count) as total_comments
# FROM songs
# WHERE creation_date BETWEEN '2013-01-01' AND '2024-12-31';
# """)
# result.show()
# #2024歌单评论占比
# result=spark.sql("""CREATE TABLE IF NOT EXISTS dws_comment_ratio_2024 AS
# SELECT
#     (CAST(SUM(CASE WHEN creation_date LIKE '2024%' THEN comment_count ELSE 0 END) AS FLOAT) /
#      NULLIF(SUM(comment_count), 0)) as ratio_2024_comments
# FROM songs
# """)
# result.show()
# #最流行的歌单类型（按播放量）
# result=spark.sql("""CREATE TABLE IF NOT EXISTS dwd_most_popular_category_by_plays AS
# SELECT category, SUM(play_count) as total_play_count
# FROM songs
# GROUP BY category
# ORDER BY total_play_count DESC
# LIMIT 1;
# """)
# result.show()
# #最流行的歌单类型数量占比
# result=spark.sql("""CREATE TABLE IF NOT EXISTS dwd_most_popular_category_ratio AS
# WITH category_counts AS (
#     SELECT category, COUNT(*) as count
#     FROM songs
#     GROUP BY category
# )
# SELECT
#     category,
#     (CAST(count AS FLOAT) / SUM(count) OVER ()) as ratio
# FROM category_counts
# ORDER BY count DESC
# LIMIT 1;
# """)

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
    "dwd_playlist_length_vs_play_count",
    "dwd_category_vs_play_count",
    "dwd_category_vs_comment_count",
    "dwd_category_vs_interactions",
    "dwd_creation_date_vs_interactions",
    "dwd_playlist_length_distribution",
    "dwd_creation_date_distribution",
    "dwd_playlist_name_vs_favorite_count",
    "dws_top_20_longest_playlists",
    "dws_category_total_play_counts",
    "dws_category_total_comment_counts",
    "dws_category_interactions_decimal",
    "dws_yearly_interactions_decimal",
    "dws_top_10_playlist_lengths",
    "dws_playlist_creation_date_distribution",
    "dws_top_30_favorites_playlists",
 ]

for table in tables_to_transfer:
    df = spark.sql(f"SELECT * FROM {table}")
    write_to_mysql(df, table)

# 停止SparkSession
spark.stop()