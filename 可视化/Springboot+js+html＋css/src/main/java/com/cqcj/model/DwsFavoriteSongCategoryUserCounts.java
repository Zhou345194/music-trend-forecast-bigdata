package com.cqcj.model;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("dws_favorite_song_category_user_counts")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsFavoriteSongCategoryUserCounts {
    private String favoriteType;
    private Long userCount;
}
