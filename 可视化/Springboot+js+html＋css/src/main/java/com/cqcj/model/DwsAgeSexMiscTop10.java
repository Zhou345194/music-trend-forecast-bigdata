package com.cqcj.model;

import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("dws_age_sex_music_top10")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DwsAgeSexMiscTop10 {
    private String age;
    private Byte sex;
    private String favoriteType;
    private Long preferenceCount;
}
