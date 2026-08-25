package com.cqcj.model;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("dws_daily_music_trend")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsDailyMusicTrend {
    private String creationDate;
    private String category;
    private Long totalPlayCount;
}
