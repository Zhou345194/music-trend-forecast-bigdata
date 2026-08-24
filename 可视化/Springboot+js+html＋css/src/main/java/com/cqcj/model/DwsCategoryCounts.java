package com.cqcj.model;

import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("dws_category_counts")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsCategoryCounts {
    private String category;
    private Long count;
}
