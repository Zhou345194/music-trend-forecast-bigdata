package com.cqcj.model;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("dws_vip_users_district_distribution")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsVipUsersDistrictDistribution {
    private String district;
    private Long vipUserCount;
}
