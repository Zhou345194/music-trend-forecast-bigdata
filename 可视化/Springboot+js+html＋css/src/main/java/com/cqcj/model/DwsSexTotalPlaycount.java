package com.cqcj.model;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("dws_sex_vs_total_playcount")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsSexTotalPlaycount {
    private Byte sex;
    private Long totalPlayCount;

}
