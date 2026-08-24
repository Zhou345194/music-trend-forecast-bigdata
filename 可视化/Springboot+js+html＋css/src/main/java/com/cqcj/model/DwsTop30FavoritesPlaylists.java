package com.cqcj.model;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("dws_top_30_favorites_playlists")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsTop30FavoritesPlaylists {
    private String name;
    private int favoriteCount;
}
