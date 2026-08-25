package com.cqcj.model;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("dws_playlist_creation_date_distribution")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsPlaylistCreationDateDistribution {
    private int year;
    private Long totalPlaylists;
}
