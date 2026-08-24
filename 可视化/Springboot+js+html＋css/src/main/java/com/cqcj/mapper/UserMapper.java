package com.cqcj.mapper;
import com.cqcj.model.*;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
public interface UserMapper {

    // 1. 动态分析各用户性别的账号等级分布情况及占比
    @Select("SELECT " +
            "    dws.sex AS sex, " +
            "    dws.accountlevel AS accountLevel, " +
            "    dws.user_count AS userCount, " +
            "    dws.ratio AS ratio " +
            "FROM " +
            "    dws_sex_vs_accountlevel_ratio dws " +
            "ORDER BY " +
            "    dws.sex, " +
            "    dws.accountlevel")
    List<DwsSexAccountlevelRatio> getGenderAccountLevelDistribution();
    // 2. 查询vip用户地区分布
    @Select("SELECT *FROM dws_vip_users_district_distribution")
    List<DwsVipUsersDistrictDistribution> getVipUserDistrictDistribution();

    // 3. 两大社交网络用户数量对比
    @Select("SELECT *FROM dws_social_network_user_counts")
    List<DwsSocialNetworkUserCounts> getcompareSocialNetworkUserCounts();

    // 4. 分析各个VIP等级对应的累计听歌量
    @Select("SELECT " +
            "    viplevel AS vipLevel, " +
            "    accountlevel AS accountLevel, " +
            "    COUNT(*) AS userCount, " +
            "    SUM(total_play_count) AS totalPlayCount " +
            "FROM " +
            "    dws_user_level_playcount_vip_distribution " +
            "GROUP BY " +
            "    viplevel, " +
            "    accountlevel")
    List<DwsUserLevelPlaycountVipDistribution> getVipLevelTotalPlaycount();

    // 5. 用户性别与累计听歌数的关系
    @Select("SELECT *FROM dws_sex_vs_total_playcount")
    List<DwsSexTotalPlaycount> getSexVsTotalPlaycount();

    // 6. 查询用户喜欢的各类型歌曲的人数
    @Select("SELECT *FROM dws_favorite_song_category_user_counts" )
    List<DwsFavoriteSongCategoryUserCounts> getUserFavoriteSongCategories();

    // 7. 累计听歌、收藏、创建、动态数与用户年龄的关系
    @Select("SELECT *FROM dws_activity_vs_age")
    List<DwsActivityAge> getActivityVsAge();

    // 8. 根据活跃程度指标排出前20名最活跃的用户并建表
    @Select("SELECT * FROM dws_top_20_active_users")
    List<DwsTop20ActiveUsers> getTop20ActiveUsers();
}