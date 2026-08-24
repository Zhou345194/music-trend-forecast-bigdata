package com.cqcj.model;

import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("dws_social_network_user_counts")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsSocialNetworkUserCounts {
    private String socialnetworks;
    private Long userCount;
}
