package com.cqcj.service;

import com.cqcj.model.*;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public interface MusicListService {
    // 1. 查询前20长的歌单长度及其播放次数
    List<DwsTop20LongestPlaylists> getTop20LongestPlaylists();

    // 2. 查询不同类型歌单的总播放量
    List<DwsCategoryTotalPlayCounts> getCategoryTotalPlayCounts();

    // 3. 查询不同类型歌单的总评论数
    List<DwsCategoryTotalCommentCounts> getCategoryTotalCommentCounts();

    // 4. 查询不同类型歌单的播放量、收藏量、转发量和评论量，保留两位小数
    List<DwsCategoryInteractionsDecimal> getCategoryInteractionsDecimal();

    // 5. 查询每年创建（2013-2024）的歌单的播放量、收藏量、转发量和评论量，保留两位小数
    List<DwsYearlyInteractionsDecimal> getYearlyInteractionsDecimal();

    // 6. 查询歌单的长度前10
    List<DwsTop10PlaylistLengths> getTop10PlaylistLengths();

    // 7. 查询歌单的创建时间分布（2013-2024）
    List<DwsPlaylistCreationDateDistribution> getPlaylistCreationDateDistribution();

    // 8. 展示歌单收藏量前30的歌单名称（词云图）
    List<DwsTop30FavoritesPlaylists> getTop30FavoritesPlaylists();

    // 总歌单数
    int getTotalPlaylists();

    // 2024年歌单占比
    String getProportionOfSongsCreatedIn2024();

    // 2013-2024年歌单总评论数
    int getTotalComments2023To2024();

    // 2024歌单评论占比
    String getProportionOfCommentsCreatedIn2024();

    // 最流行的歌单类型
    String getMostPopularCategory();

    // 最流行的歌单类型数量占比
    String getPopularCategoryProportion();
}