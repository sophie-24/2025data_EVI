
package com.example.evidashboard.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RegionDto {
    private String code;
    private String name;
    private double averageIncome;
    private double seniorRatio;
    private String housingType;
    private int insulationGrade;
    private double shelterAccessScore;
    private Object geojson;
}
