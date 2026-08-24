package com.cqcj.mapper;

import com.cqcj.model.*;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
public interface MusicListMapper {

    // 1. 查询前20长的歌单长度及其播放次数
    @Select("SELECT *FROM dws_top_20_longest_playlists;")
    List<DwsTop20LongestPlaylists> getTop20LongestPlaylists();

    // 2. 查询不同类型歌单的总播放量
    @Select("SELECT *FROM dws_category_total_play_counts;")
    List<DwsCategoryTotalPlayCounts> getCategoryTotalPlayCounts();

    // 3. 查询不同类型歌单的总评论数
    @Select("SELECT *FROM dws_category_total_comment_counts;")
    List<DwsCategoryTotalCommentCounts> getCategoryTotalCommentCounts();


    // 4. 查询不同类型歌单的播放量、收藏量、转发量和评论量，保留两位小数
    @Select("SELECT *FROM dws_category_interactions_decimal;")
    List<DwsCategoryInteractionsDecimal> getCategoryInteractionsDecimal();

    // 5. 查询每年创建（2013-2024）的歌单的播放量、收藏量、转发量和评论量，保留两位小数
    @Select("SELECT *FROM dws_yearly_interactions_decimal;" )
    List<DwsYearlyInteractionsDecimal> getYearlyInteractionsDecimal();

    // 6. 查询歌单的长度前10
    @Select("SELECT *FROM dws_top_10_playlist_lengths;")
    List<DwsTop10PlaylistLengths> getTop10PlaylistLengths();

    // 7. 查询歌单的创建时间分布（2013-2024）
    @Select("SELECT *FROM dws_playlist_creation_date_distribution;")
    List<DwsPlaylistCreationDateDistribution> getPlaylistCreationDateDistribution();

    // 8. 展示歌单收藏量前30的歌单名称（词云图）
    @Select("SELECT *FROM dws_top_30_favorites_playlists;")
    List<DwsTop30FavoritesPlaylists> getTop30FavoritesPlaylists();

    // 总歌单数
    @Select("SELECT COUNT(*) as total FROM songs;")
    int getTotalPlaylists();

    // 2024年歌单占比
    @Select("SELECT CONCAT(FORMAT(COUNT(CASE WHEN YEAR(creation_date) = 2024 THEN 1 ELSE NULL END) / COUNT(*) * 100, 2), '%') as proportion " +
            "FROM songs")
    String getProportionOfSongsCreatedIn2024();

    // 2013-2024年歌单总评论数
    @Select("SELECT SUM(comment_count) as total_comments " +
            "FROM songs " +
            "WHERE creation_date BETWEEN '2013-01-01' AND '2024-12-31'")
    int getTotalComments2023To2024();

    // 2024歌单评论占比
    @Select("SELECT CONCAT(FORMAT(SUM(CASE WHEN creation_date LIKE '%2024%' THEN comment_count ELSE 0 END) / SUM(comment_count) * 100, 2), '%') as proportion " +
            "FROM songs")
    String getProportionOfCommentsCreatedIn2024();

    // 最流行的歌单类型
    @Select("SELECT category, SUM(play_count) as total_plays " +
            "FROM songs " +
            "GROUP BY category " +
            "ORDER BY total_plays DESC " +
            "LIMIT 1")
    String getMostPopularCategory();

    // 最流行的歌单类型数量占比
    @Select("SELECT CONCAT(FORMAT((COUNT(*) / (SELECT COUNT(*) FROM songs)) * 100, 2), '%') as proportion " +
            "FROM songs " +
            "GROUP BY category " +
            "ORDER BY COUNT(*) DESC " +
            "LIMIT 1")
    String getPopularCategoryProportion();
}