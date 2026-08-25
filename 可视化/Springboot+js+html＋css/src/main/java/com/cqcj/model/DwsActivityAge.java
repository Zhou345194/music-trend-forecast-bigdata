package com.cqcj.model;

import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("dws_activity_vs_age")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsActivityAge {
    private String age;
    private Long totalPlayCount;
    private Long totalCollection;
    private Long totalCreation;
    private Long totalEventcount;
}
