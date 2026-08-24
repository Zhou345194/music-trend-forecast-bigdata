package com.cqcj.model;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@TableName("songs")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class Songs{
    private int id;
    private String name;
    private String creationDate;
    private int playCount;
    private int favoriteCount;
    private int forwardCount;
    private int commentCount;
    private int playlistLength;
    private String category;
}
