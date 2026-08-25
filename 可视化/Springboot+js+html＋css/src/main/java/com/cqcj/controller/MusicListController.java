package com.cqcj.controller;

import com.cqcj.config.Result;
import com.cqcj.model.*;
import com.cqcj.service.MusicListService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/getMusicList")
@Slf4j
public class MusicListController {

    private final MusicListService musicListService;

    @Autowired
    public MusicListController(MusicListService musicListService) {
        this.musicListService = musicListService;
    }

    //  1. 查询前20长的歌单长度及其播放次数
    @GetMapping("/getTop20LongestPlaylists")
    public Result getTop20LongestPlaylists() {
        List<DwsTop20LongestPlaylists> Top20LongestPlaylistsList = musicListService.getTop20LongestPlaylists();
        log.info("获取成功");
        return Result.success(Top20LongestPlaylistsList);
    }

    // 2. 查询不同类型歌单的总播放量
    @GetMapping("/getCategoryTotalPlayCounts")
    public Result getCategoryTotalPlayCounts() {
        List<DwsCategoryTotalPlayCounts> CategoryTotalPlayCountsList = musicListService.getCategoryTotalPlayCounts();
        log.info("获取成功");
        return Result.success(CategoryTotalPlayCountsList);
    }

    // 3. 查询不同类型歌单的总评论数
    @GetMapping("/getCategoryTotalCommentCounts")
    public Result getCategoryTotalCommentCounts() {
        List<DwsCategoryTotalCommentCounts> CategoryTotalCommentCountsList = musicListService.getCategoryTotalCommentCounts();
        log.info("获取成功");
        return Result.success(CategoryTotalCommentCountsList);
    }

    // 4. 查询不同类型歌单的播放量、收藏量、转发量和评论量，保留两位小数
    @GetMapping("/getCategoryInteractionsDecimal")
    public Result getCategoryInteractionsDecimal() {
        List<DwsCategoryInteractionsDecimal> categoryInteractions = musicListService.getCategoryInteractionsDecimal();
        log.info("获取成功");
        return Result.success(categoryInteractions);
    }

    // 5. 查询每年创建（2013-2024）的歌单的播放量、收藏量、转发量和评论量，保留两位小数
    @GetMapping("/getYearlyInteractionsDecimal")
    public Result getYearlyInteractionsDecimal() {
        List<DwsYearlyInteractionsDecimal> yearlyInteractions = musicListService.getYearlyInteractionsDecimal();
        log.info("获取成功");
        return Result.success(yearlyInteractions);
    }

    // 6. 查询歌单的长度前10
    @GetMapping("/getTop10PlaylistLengths")
    public Result getTop10PlaylistLengths() {
        List<DwsTop10PlaylistLengths> top10PlaylistLengths = musicListService.getTop10PlaylistLengths();
        log.info("获取成功");
        return Result.success(top10PlaylistLengths);
    }

    // 7. 查询歌单的创建时间分布（2013-2024）
    @GetMapping("/getPlaylistCreationDateDistribution")
    public Result getPlaylistCreationDateDistribution() {
        List<DwsPlaylistCreationDateDistribution> playlistCreationDates = musicListService.getPlaylistCreationDateDistribution();
        log.info("获取成功");
        return Result.success(playlistCreationDates);
    }

    // 8. 展示歌单收藏量前30的歌单名称（词云图）
    @GetMapping("/getTop30FavoritesPlaylists")
    public Result getTop30FavoritesPlaylists() {
        List<DwsTop30FavoritesPlaylists> top30FavoritesPlaylists = musicListService.getTop30FavoritesPlaylists();
        log.info("获取成功");
        return Result.success(top30FavoritesPlaylists);
    }

    // 总歌单数
    @GetMapping("/getTotalPlaylists")
    public Result getTotalPlaylists() {
        int totalPlaylists = musicListService.getTotalPlaylists();
        log.info("获取成功");
        return Result.success(totalPlaylists);
    }

    // 2024年歌单占比
    @GetMapping("/getProportionOfSongsCreatedIn2024")
    public Result getProportionOfSongsCreatedIn2024() {
        String proportion = musicListService.getProportionOfSongsCreatedIn2024();
        log.info("获取成功");
        return Result.success(proportion);
    }

    // 2013-2024年歌单总评论数
    @GetMapping("/getTotalComments2023To2024")
    public Result getTotalComments2023To2024() {
        int totalComments = musicListService.getTotalComments2023To2024();
        log.info("获取成功");
        return Result.success(totalComments);
    }

    // 2024歌单评论占比
    @GetMapping("/getProportionOfCommentsCreatedIn2024")
    public Result getProportionOfCommentsCreatedIn2024() {
        String proportion = musicListService.getProportionOfCommentsCreatedIn2024();
        log.info("获取成功");
        return Result.success(proportion);
    }

    // 最流行的歌单类型
    @GetMapping("/getMostPopularCategory")
    public Result getMostPopularCategory() {
        String mostPopularCategory = musicListService.getMostPopularCategory();
        log.info("获取成功");
        return Result.success(mostPopularCategory);
    }

    // 最流行的歌单类型数量占比
    @GetMapping("/getPopularCategoryProportion")
    public Result getPopularCategoryProportion() {
        String proportion = musicListService.getPopularCategoryProportion();
        log.info("获取成功");
        return Result.success(proportion);
    }
}