package com.cqcj.model;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("dws_user_level_playcount_vip_distribution")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsUserLevelPlaycountVipDistribution {
    private Byte vipLevel;
    private Byte accountLevel;
    private Long userCount;
    private Long totalPlayCount;
}
