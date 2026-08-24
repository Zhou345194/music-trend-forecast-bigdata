package com.cqcj.controller;

import com.cqcj.config.Result;
import com.cqcj.model.*;
import com.cqcj.service.MusicTrendService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/getMusicTrends")
@Slf4j
public class MusicTrendController {

    private final MusicTrendService musicTrendService;

    @Autowired
    public MusicTrendController(MusicTrendService musicTrendService) {
        this.musicTrendService = musicTrendService;
    }

    // 1. 查询每个音乐类型的最喜欢的年龄段
    @GetMapping("/getFavoriteTypeByAge")
    public Result getFavoriteTypeByAge() {
        List<DwsAgeSexMiscTop10> favoriteTypesList = musicTrendService.getFavoriteTypeByAge();
        log.info("获取成功");
        return Result.success(favoriteTypesList);
    }

    // 2. 查询不同VIP等级喜欢的音乐类型
    @GetMapping("/getVipMusicPreference")
    public Result getVipMusicPreference(){
        List<DwsVipMusicPreference> VipMusicPreferenceList= musicTrendService.getVipMusicPreference();
        log.info("获取成功");
        return Result.success(VipMusicPreferenceList);
    }

    // 3. 查询2013年-2024年不同日期的音乐类型播放量
    @GetMapping("/getDailyMusicTrend")
    public Result getDailyMusicTrend(){
        List<DwsDailyMusicTrend> DailyMusicTrendList= musicTrendService.getDailyMusicTrend();
        log.info("获取成功");
        return Result.success(DailyMusicTrendList);
    }

    // 4. 获取前20受到关注的歌单
    @GetMapping("/getPopularPlaylistsTop20")
    public Result getPopularPlaylistsTop20(){
        List<DwsPopularPlaylistsTop20> PopularPlaylistsTop20List= musicTrendService.getPopularPlaylistsTop20();
        log.info("获取成功");
        return Result.success(PopularPlaylistsTop20List);
    }

    // 5. 查询前20的playlist_length和平均互动数
    @GetMapping("/getPlaylistInteractionTop20")
    public Result getPlaylistInteractionTop20(){
        List<DwsPlaylistInteractionTop20> PlaylistInteractionTop20List= musicTrendService.getPlaylistInteractionTop20();
        log.info("获取成功");
        return Result.success(PlaylistInteractionTop20List);
    }



    // 7. 查询不同类型歌单category数量
    @GetMapping("/getCategoryCounts")
    public Result getCategoryCounts(){
        List<DwsCategoryCounts> CategoryCountsList= musicTrendService.getCategoryCounts();
        log.info("获取成功");
        return Result.success(CategoryCountsList);
    }

    // 8. 展示2024年创建的歌单数量
    @GetMapping("/getSongsCreatedIn2024")
    public Result<Integer> getSongsCreatedIn2024() {
        int count = musicTrendService.getSongsCreatedIn2024();
        log.info("2024年创建的歌单数量: {}", count);
        return Result.success(count);
    }

    // 9. 预测2025年最流行的数据类型,例如‘流行’
    @GetMapping("/getPredictedTrend2025")
    public Result getPredictedTrend2025(){
        List<DwsPredictedTrend2025> PredictedTrend2025List= musicTrendService.getPredictedTrend2025();
        log.info("获取成功");
        return Result.success(PredictedTrend2025List);
    }

    // 6. 查询不同地区用户对不同类型音乐的偏好
    @GetMapping("/getDistrictMusicPreference")
    public Result getDistrictMusicPreference(){
        List<DwsDistrictMusicPreference> DistrictMusicPreferenceList= musicTrendService.getDistrictMusicPreference();
        log.info("获取成功");
        return Result.success(DistrictMusicPreferenceList);
    }

}