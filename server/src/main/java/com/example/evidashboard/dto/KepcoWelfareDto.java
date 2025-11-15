
package com.example.evidashboard.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class KepcoWelfareDto {
    private String year;
    private String month;
    private String metro;
    private String city;
    private String wfType; // 복지할인유형
    private int wfCnt;     // 복지할인 건수
}
