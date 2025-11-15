
package com.example.evidashboard.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DashboardDataDto {
    private String code;
    private String name;
    private double averageIncome;
    private double seniorRatio;
    private Object geojson; // For simplicity, kept as Object
    private WeatherDto weather;
    private double eviScore;
    private long vulnerableCount;
    private long anomalyCount;
    private List<UserDto> users;
    private double heiScore; // Housing Energy Inefficiency Score
    private double ahsScore; // Access to Heat Shelter Score
    private double auiScore; // Awareness & Utilization Index Score
}
