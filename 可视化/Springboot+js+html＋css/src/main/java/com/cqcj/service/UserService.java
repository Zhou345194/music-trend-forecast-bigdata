package com.cqcj.service;

import com.cqcj.model.*;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public interface UserService {
    // 1. 动态分析各用户性别的账号等级分布情况及占比
    List<DwsSexAccountlevelRatio> getGenderAccountLevelDistribution();

    // 2. 查询vip用户地区分布
    List<DwsVipUsersDistrictDistribution> getVipUserDistrictDistribution();

    // 3. 两大社交网络用户数量对比
    List<DwsSocialNetworkUserCounts> getcompareSocialNetworkUserCounts();

    // 4. 分析各个VIP等级对应的累计听歌量
    List<DwsUserLevelPlaycountVipDistribution> getVipLevelTotalPlaycount();

    // 5. 用户性别与累计听歌数的关系
    List<DwsSexTotalPlaycount> getSexVsTotalPlaycount();

    // 6. 查询用户喜欢的各类型歌曲的人数
    List<DwsFavoriteSongCategoryUserCounts> getUserFavoriteSongCategories();

    // 7. 累计听歌、收藏、创建、动态数与用户年龄的关系
    List<DwsActivityAge> getActivityVsAge();

    // 8. 根据活跃程度指标排出前20名最活跃的用户并建表
    List<DwsTop20ActiveUsers> getTop20ActiveUsers();

}
