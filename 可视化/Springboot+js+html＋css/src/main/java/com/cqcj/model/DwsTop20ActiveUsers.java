package com.cqcj.model;

import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
@TableName("dws_top_20_active_users")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsTop20ActiveUsers {
    private Long userid;
    private BigDecimal activityScore;
}
