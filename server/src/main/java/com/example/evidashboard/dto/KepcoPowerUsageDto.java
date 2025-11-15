
package com.example.evidashboard.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true) // API 응답에 있지만 사용하지 않을 필드는 무시
public class KepcoPowerUsageDto {
    private String year;
    private String month;
    private String metro;
    private String city;
    private String cntr; // 계약종별
    private int custCnt; // 고객호수
    private long powerUsage; // 전력사용량
    private long bill; // 전기요금
    private double unitCost; // 평균판매단가
    private long cntrPwr; // 계약전력
}
