package com.cqcj.model;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("dws_top_10_playlist_lengths")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsTop10PlaylistLengths {
    private int playlistLength;
    private Long playlistCount;
}
