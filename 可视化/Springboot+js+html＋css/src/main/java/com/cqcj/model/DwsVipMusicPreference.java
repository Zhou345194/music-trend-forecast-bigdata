package com.cqcj.model;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("dws_vip_music_preference")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsVipMusicPreference {
    private Byte viplevel;
    private String favoriteType; // 对应数据库字段 favorite_type
    private Long preferenceCount; // 对应数据库字段 preference_count
}
