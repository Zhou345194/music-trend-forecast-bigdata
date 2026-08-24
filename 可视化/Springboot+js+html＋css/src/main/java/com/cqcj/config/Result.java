package com.cqcj.config;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * @author n7c.swe
 * {@code @date} 2024-05
 */

@Data
@AllArgsConstructor
@NoArgsConstructor
public class Result<T> {

    private Integer code; // 响应码 1.成功 0.失败
    private String msg;
    private T data;

    public static <T> Result<T> success(T data) {
        return new Result<>(1, "success", data);
    }

    public static <T> Result<T> error(String msg) {
        return new Result<>(0, msg, null);
    }


}
