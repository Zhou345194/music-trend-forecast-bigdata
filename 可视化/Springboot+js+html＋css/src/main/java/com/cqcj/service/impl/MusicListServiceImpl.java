package com.cqcj.service.impl;

import com.cqcj.mapper.MusicListMapper;
import com.cqcj.model.*;
import com.cqcj.service.MusicListService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MusicListServiceImpl implements MusicListService {
    private final MusicListMapper musicListMapper;

    @Autowired
    public MusicListServiceImpl(MusicListMapper musicListMapper){this.musicListMapper=musicListMapper;}

    @Override
    public List<DwsTop20LongestPlaylists> getTop20LongestPlaylists() {
        return musicListMapper.getTop20LongestPlaylists();
    }

    @Override
    public List<DwsCategoryTotalPlayCounts> getCategoryTotalPlayCounts() {
        return musicListMapper.getCategoryTotalPlayCounts();
    }

    @Override
    public List<DwsCategoryTotalCommentCounts> getCategoryTotalCommentCounts() {
        return musicListMapper.getCategoryTotalCommentCounts();
    }

    @Override
    public List<DwsCategoryInteractionsDecimal> getCategoryInteractionsDecimal() {
        return musicListMapper.getCategoryInteractionsDecimal();
    }

    @Override
    public List<DwsYearlyInteractionsDecimal> getYearlyInteractionsDecimal() {
        return musicListMapper.getYearlyInteractionsDecimal();
    }

    @Override
    public List<DwsTop10PlaylistLengths> getTop10PlaylistLengths() {
        return musicListMapper.getTop10PlaylistLengths();
    }

    @Override
    public List<DwsPlaylistCreationDateDistribution> getPlaylistCreationDateDistribution() {
        return musicListMapper.getPlaylistCreationDateDistribution();
    }

    @Override
    public List<DwsTop30FavoritesPlaylists> getTop30FavoritesPlaylists() {
        return musicListMapper.getTop30FavoritesPlaylists();
    }

    @Override
    public int getTotalPlaylists() {
        return musicListMapper.getTotalPlaylists();
    }

    @Override
    public String getProportionOfSongsCreatedIn2024() {
        return musicListMapper.getProportionOfSongsCreatedIn2024();
    }

    @Override
    public int getTotalComments2023To2024() {
        return musicListMapper.getTotalComments2023To2024();
    }

    @Override
    public String getProportionOfCommentsCreatedIn2024() {
        return musicListMapper.getProportionOfCommentsCreatedIn2024();
    }

    @Override
    public String getMostPopularCategory() {
        return musicListMapper.getMostPopularCategory();
    }

    @Override
    public String getPopularCategoryProportion() {
        return musicListMapper.getPopularCategoryProportion();
    }
}