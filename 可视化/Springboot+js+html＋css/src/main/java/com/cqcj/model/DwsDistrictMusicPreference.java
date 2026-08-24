package com.cqcj.model;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("dws_district_music_preference")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsDistrictMusicPreference {
    private String district;
    private String favoriteType;
    private Long preferenceCount;
}

