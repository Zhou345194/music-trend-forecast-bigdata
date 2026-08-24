package com.cqcj.model;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("dws_playlist_interaction_top20")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsPlaylistInteractionTop20 {
    private int playlistLength;
    private double avgPlayCount;
    private double avgFavoriteCount;
    private double avgForwardCount;
    private double avgCommentCount;
}
