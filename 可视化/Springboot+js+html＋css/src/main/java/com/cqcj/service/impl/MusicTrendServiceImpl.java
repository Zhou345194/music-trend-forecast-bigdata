package com.cqcj.service.impl;

import com.cqcj.mapper.MusicTrendMapper;
import com.cqcj.model.*;
import com.cqcj.service.MusicTrendService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MusicTrendServiceImpl implements MusicTrendService {

    private final MusicTrendMapper musicTrendMapper;

    @Autowired
    public MusicTrendServiceImpl(MusicTrendMapper musicTrendMapper) {
        this.musicTrendMapper = musicTrendMapper;
    }

    @Override
    public List<DwsAgeSexMiscTop10> getFavoriteTypeByAge() {
        return musicTrendMapper.getFavoriteTypeByAge();
    }

    @Override
    public List<DwsVipMusicPreference> getVipMusicPreference() {
        return musicTrendMapper.getVipMusicPreference();
    }

    @Override
    public List<DwsDailyMusicTrend> getDailyMusicTrend() {
        return musicTrendMapper.getDailyMusicTrend();
    }

    @Override
    public List<DwsPopularPlaylistsTop20> getPopularPlaylistsTop20() {
        return musicTrendMapper.getPopularPlaylistsTop20();
    }

    @Override
    public List<DwsPlaylistInteractionTop20> getPlaylistInteractionTop20() {
        return musicTrendMapper.getPlaylistInteractionTop20();
    }

    @Override
    public List<DwsDistrictMusicPreference> getDistrictMusicPreference() {
        return musicTrendMapper.getDistrictMusicPreference();
    }

    @Override
    public List<DwsCategoryCounts> getCategoryCounts() {
        return musicTrendMapper.getCategoryCounts();
    }

    @Override
    public int getSongsCreatedIn2024() {
        return musicTrendMapper.getSongsCreatedIn2024();
    }

    @Override
    public List<DwsPredictedTrend2025> getPredictedTrend2025() {
        return musicTrendMapper.getPredictedTrend2025();
    }
}