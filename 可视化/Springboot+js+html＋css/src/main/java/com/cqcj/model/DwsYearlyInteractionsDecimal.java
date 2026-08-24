package com.cqcj.model;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("dws_yearly_interactions_decima")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsYearlyInteractionsDecimal {
    private int year;
    private double avgPlayCount;
    private double avgFavoriteCount;
    private double avgForwardCount;
    private double avgCommentCount;
}
