package com.cqcj.service;


import com.cqcj.model.*;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public interface MusicTrendService {

    // 1. 查询每个音乐类型的最喜欢的年龄段
    List<DwsAgeSexMiscTop10> getFavoriteTypeByAge();

    // 2. 查询不同VIP等级喜欢的音乐类型
    List<DwsVipMusicPreference> getVipMusicPreference();

    // 3. 查询2013年-2024年不同日期的音乐类型播放量
    List<DwsDailyMusicTrend> getDailyMusicTrend();

    // 4. 获取前20受到关注的歌单
    List<DwsPopularPlaylistsTop20> getPopularPlaylistsTop20();

    // 5. 查询前20的playlist_length和平均互动数
    List<DwsPlaylistInteractionTop20> getPlaylistInteractionTop20();

    // 6. 查询不同地区用户对不同类型音乐的偏好
    List<DwsDistrictMusicPreference> getDistrictMusicPreference();

    // 7. 查询不同类型歌单category数量并建表 dws_category_counts
    List<DwsCategoryCounts> getCategoryCounts();

    // 8. 展示2024年创建的歌单数量
    int getSongsCreatedIn2024();

    // 9. 预测2025年最流行的数据类型,例如‘流行’
    List<DwsPredictedTrend2025> getPredictedTrend2025();

}