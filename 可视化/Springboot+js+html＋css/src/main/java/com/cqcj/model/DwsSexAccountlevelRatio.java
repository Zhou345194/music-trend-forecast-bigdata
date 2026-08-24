package com.cqcj.model;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("dws_sex_vs_accountlevel_ratio")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsSexAccountlevelRatio {
    private Byte sex;
    private Byte accountLevel;
    private Long userCount;
    private double ratio;
}
