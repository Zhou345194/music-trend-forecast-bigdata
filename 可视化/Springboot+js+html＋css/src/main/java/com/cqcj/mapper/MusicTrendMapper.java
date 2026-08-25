package com.cqcj.mapper;

import com.cqcj.model.*;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
public interface MusicTrendMapper {

    // 1. 查询每个音乐类型的最喜欢的年龄段
    @Select("SELECT " +
            "    dws.sex AS sex, " +
            "    dws.favorite_type AS favoriteType, " +
            "    COUNT(*) AS preferenceCount, " +
            "    CAST(COUNT(*) AS DOUBLE) / totalSex.total * 100 AS ratio " +
            "FROM " +
            "    dws_age_sex_music_top10 dws " +
            "JOIN (" +
            "    SELECT " +
            "        sex, " +
            "        COUNT(*) AS total " +
            "    FROM " +
            "        dws_age_sex_music_top10 " +
            "    GROUP BY " +
            "        sex" +
            ") AS totalSex ON dws.sex = totalSex.sex " +
            "GROUP BY " +
            "    dws.sex, " +
            "    dws.favorite_type, " +
            "    totalSex.total " +
            "ORDER BY " +
            "    dws.sex, " +
            "    preferenceCount DESC")
    List<DwsAgeSexMiscTop10>  getFavoriteTypeByAge();



    // 2. 查询不同VIP等级（viplevel）喜欢的音乐类型favorite_type
    @Select("SELECT \n" +
            "    t.viplevel, \n" +
            "    t.favorite_type AS favoriteType, \n" +
            "    t.preference_count AS preferenceCount\n" +
            "FROM \n" +
            "    dws_vip_music_preference t\n" +
            "JOIN (\n" +
            "    SELECT \n" +
            "        viplevel, \n" +
            "        MAX(preference_count) AS maxPreferenceCount\n" +
            "    FROM \n" +
            "        dws_vip_music_preference \n" +
            "    WHERE \n" +
            "        viplevel BETWEEN 0 AND 10 \n" +
            "    GROUP BY \n" +
            "        viplevel\n" +
            ") max_prefs ON \n" +
            "    t.viplevel = max_prefs.viplevel \n" +
            "AND \n" +
            "    t.preference_count = max_prefs.maxPreferenceCount \n" +
            "WHERE \n" +
            "    t.viplevel BETWEEN 0 AND 10 \n" +
            "ORDER BY \n" +
            "    t.viplevel;")
    List<DwsVipMusicPreference> getVipMusicPreference();

    // 3. 查询2013年-2024年不同日期creation_date的音乐类型category的播放量
    @Select("SELECT \n" +
            "    creation_date AS creationDate, \n" +
            "    category, \n" +
            "    SUM(total_play_count) AS totalPlayCount\n" +
            "FROM \n" +
            "    dws_daily_music_trend \n" +
            "WHERE \n" +
            "    creation_date BETWEEN '2013-01-01' AND '2024-12-31' \n" +
            "GROUP BY \n" +
            "    creation_date, \n" +
            "    category \n" +
            "ORDER BY \n" +
            "    creation_date;")
    List<DwsDailyMusicTrend> getDailyMusicTrend();

    // 4. 根据play_count、favorite_count、forward_count和comment_count的变化，获取前20受到关注的歌单
    @Select("SELECT *FROM dws_popular_playlists_top20;" )
    List<DwsPopularPlaylistsTop20> getPopularPlaylistsTop20();

    // 5. 查询前20的playlist_length和avg_play_count 、avg_favorite_count、avg_forward_count 、avg_comment_count 的表现，
    // avg_play_count 、avg_favorite_count、avg_forward_count 、avg_comment_count都保留两位小数，
    @Select("SELECT *FROM dws_playlist_interaction_top20;")
    List<DwsPlaylistInteractionTop20> getPlaylistInteractionTop20();

    // 6. 查询不同地区用户对不同类型音乐的偏好
    @Select("SELECT *FROM dws_district_music_preference;")
    List<DwsDistrictMusicPreference> getDistrictMusicPreference();

    // 7. 查询不同类型歌单category数量
    @Select("SELECT *FROM dws_category_counts;")
    List<DwsCategoryCounts> getCategoryCounts();

    // 8. 展示2024年创建的歌单数量，例如：‘93397’
    @Select("SELECT COUNT(*) AS songCount " +
            "FROM songs " +
            "WHERE YEAR(creation_date) = 2024;")
    int getSongsCreatedIn2024();


    // 9. 预测2025年最流行的数据类型,例如‘流行’
    @Select("SELECT *FROM dws_predicted_trend_2025;")
    List<DwsPredictedTrend2025> getPredictedTrend2025();
}