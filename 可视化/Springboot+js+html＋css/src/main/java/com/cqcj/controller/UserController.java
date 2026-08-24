package com.cqcj.controller;

import com.cqcj.config.Result;
import com.cqcj.model.*;
import com.cqcj.service.UserService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/getUsers")
@Slf4j
public class UserController {

    private final UserService userService;

    @Autowired
    public UserController(UserService userService) {
        this.userService = userService;
    }

        // 1. 动态分析各用户性别的账号等级分布情况及占比
        @GetMapping("/getGenderAccountLevelDistribution")
        public Result getGenderAccountLevelDistribution() {
            List<DwsSexAccountlevelRatio> GenderAccountLevelDistributionList = userService.getGenderAccountLevelDistribution();
            log.info("获取成功");
            return Result.success(GenderAccountLevelDistributionList);
        }

        // 2. 查询vip用户地区分布
        @GetMapping("/getVipUserDistrictDistribution")
       public Result getVipUserDistrictDistribution() {
            List<DwsVipUsersDistrictDistribution> VipUserDistrictDistributionList = userService.getVipUserDistrictDistribution();
            log.info("获取成功");
            return Result.success(VipUserDistrictDistributionList);
        }

        // 3. 两大社交网络用户数量对比
        @GetMapping("/getcompareSocialNetworkUserCounts")
        public Result getcompareSocialNetworkUserCounts() {
            List<DwsSocialNetworkUserCounts> compareSocialNetworkUserCountsList = userService.getcompareSocialNetworkUserCounts();
            log.info("获取成功");
            return Result.success(compareSocialNetworkUserCountsList);
    }

        // 4. 分析各个VIP等级对应的累计听歌量
        @GetMapping("/getVipLevelTotalPlaycount")
        public Result getVipLevelTotalPlaycount() {
            List<DwsUserLevelPlaycountVipDistribution> VipLevelTotalPlaycountList = userService.getVipLevelTotalPlaycount();
            log.info("获取成功");
            return Result.success(VipLevelTotalPlaycountList);
    }

        // 5. 用户性别与累计听歌数的关系
        @GetMapping("/getSexVsTotalPlaycount")
        public Result getSexVsTotalPlaycount() {
            List<DwsSexTotalPlaycount> SexVsTotalPlaycountList = userService.getSexVsTotalPlaycount();
            log.info("获取成功");
            return Result.success(SexVsTotalPlaycountList);
    }
        // 6. 查询用户喜欢的各类型歌曲的人数
        @GetMapping("/getUserFavoriteSongCategories")
        public Result getUserFavoriteSongCategories() {
            List<DwsFavoriteSongCategoryUserCounts> UserFavoriteSongCategoriesList = userService.getUserFavoriteSongCategories();
            log.info("获取成功");
            return Result.success(UserFavoriteSongCategoriesList);
    }

        // 7. 累计听歌、收藏、创建、动态数与用户年龄的关系

        @GetMapping("/getActivityVsAge")
        public Result getActivityVsAge() {
            List<DwsActivityAge> ActivityVsAgeList = userService.getActivityVsAge();
            log.info("获取成功");
            return Result.success(ActivityVsAgeList);
    }

        // 8. 根据活跃程度指标排出前20名最活跃的用户并建表
        @GetMapping("/getTop20ActiveUsers")
        public Result getTop20ActiveUsers() {
            List<DwsTop20ActiveUsers> Top20ActiveUsersList = userService.getTop20ActiveUsers();
            log.info("获取成功");
            return Result.success(Top20ActiveUsersList);
    }

}