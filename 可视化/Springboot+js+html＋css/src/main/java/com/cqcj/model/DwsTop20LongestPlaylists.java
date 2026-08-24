package com.cqcj.model;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("dws_top_20_longest_playlists")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsTop20LongestPlaylists {
    private int playlistLength;
    private Long totalPlayCount;
    private Long playlistCount;
}
