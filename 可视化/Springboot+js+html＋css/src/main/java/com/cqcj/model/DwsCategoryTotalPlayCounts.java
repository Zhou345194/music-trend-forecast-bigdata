package com.cqcj.model;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("dws_catrgory_total_play_counts")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsCategoryTotalPlayCounts {
    private String category;
    private Long totalPlayCount;
}
