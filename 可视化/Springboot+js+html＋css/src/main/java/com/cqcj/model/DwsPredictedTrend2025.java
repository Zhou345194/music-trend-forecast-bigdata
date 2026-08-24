package com.cqcj.model;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("dws_predicted_trend_2025")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsPredictedTrend2025 {
    private String category;
    private Long totalPlayCount;
}
