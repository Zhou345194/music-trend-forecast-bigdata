package com.cqcj.model;

import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("dws_category_total_comment_counts")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsCategoryTotalCommentCounts {
    private String category;
    private Long totalCommentCount;
}
