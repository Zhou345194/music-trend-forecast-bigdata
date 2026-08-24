package com.cqcj.service.impl;

import com.cqcj.mapper.UserMapper;
import com.cqcj.model.*;
import com.cqcj.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserServiceImpl implements UserService {
    private final UserMapper userMapper;

    @Autowired
    public UserServiceImpl(UserMapper userMapper) {
        this.userMapper = userMapper;
    }

    @Override
    public List<DwsSexAccountlevelRatio> getGenderAccountLevelDistribution() {
        return userMapper.getGenderAccountLevelDistribution();
    }

    @Override
    public List<DwsVipUsersDistrictDistribution> getVipUserDistrictDistribution() {
        return userMapper.getVipUserDistrictDistribution();
    }

    @Override
    public List<DwsSocialNetworkUserCounts> getcompareSocialNetworkUserCounts() {
        return userMapper.getcompareSocialNetworkUserCounts();
    }

    @Override
    public List<DwsUserLevelPlaycountVipDistribution> getVipLevelTotalPlaycount() {
        return userMapper.getVipLevelTotalPlaycount();
    }

    @Override
    public List<DwsSexTotalPlaycount> getSexVsTotalPlaycount() {
        return userMapper.getSexVsTotalPlaycount();
    }

    @Override
    public  List<DwsFavoriteSongCategoryUserCounts> getUserFavoriteSongCategories() {
        return userMapper.getUserFavoriteSongCategories();
    }

    @Override
    public  List<DwsActivityAge> getActivityVsAge() {
        return userMapper.getActivityVsAge();
    }

    @Override
    public   List<DwsTop20ActiveUsers> getTop20ActiveUsers() {
        return userMapper.getTop20ActiveUsers();
    }

}
