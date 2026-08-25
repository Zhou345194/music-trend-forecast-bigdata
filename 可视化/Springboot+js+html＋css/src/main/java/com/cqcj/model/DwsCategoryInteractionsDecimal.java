package com.cqcj.model;

import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("dws_category_interactions_decimal")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsCategoryInteractionsDecimal {
    private String category;
    private double avgPlayCount;
    private double avgFavoriteCount;
    private double avgForwardCount;
    private double avgCommentCount;
}
