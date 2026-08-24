package com.cqcj.model;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("dws_popular_playlists_top20")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsPopularPlaylistsTop20 {
    private int id;
    private String name;
    private String creationDate;
    private int playCount;
    private int favoriteCount;
    private int forwardCount;
    private int commentCount;
    private int playlistLength;
    private String category;
    private int rn;
}
