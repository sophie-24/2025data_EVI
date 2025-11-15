package com.example.evidashboard.dto;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class UserDto {
    private String id;
    private String name;
    private int age;
    private String regionCode;
    private String regionName;
    private String address;
    private double income;
    private PowerUsageDto powerUsage;
    private ZScoresDto zScores;
    private double eviScore;
    private boolean isAnomaly;
    private boolean hasChronicDisease;
    private boolean isSingleHousehold;
    private String familyType;
    private String housingType;
    private int insulationGrade;
    private boolean hasVoucher;
    private double voucherUtilizationRate;
    private boolean isBasicLivelihoodRecipient;
    private String heatingCoolingQuality;
    private String energyUsagePattern;
    private boolean isNewApartmentGoodInsulation;
    private boolean isDisabled;
    private boolean hasWelfareCenterAccessDifficulty;
    private boolean isDigitallyMarginalized;
    private boolean isMulticultural;
    private String utilityBillDelinquency;
    private boolean hasFinancialArrears;

    // Manual All-Args constructor to remove Lombok ambiguity
    public UserDto(String id, String name, int age, String regionCode, String regionName, String address, double income,
                   PowerUsageDto powerUsage, ZScoresDto zScores, double eviScore, boolean isAnomaly,
                   boolean hasChronicDisease, boolean isSingleHousehold, String familyType, String housingType,
                   int insulationGrade, boolean hasVoucher, double voucherUtilizationRate,
                   boolean isBasicLivelihoodRecipient, String heatingCoolingQuality, String energyUsagePattern,
                   boolean isNewApartmentGoodInsulation, boolean isDisabled, boolean hasWelfareCenterAccessDifficulty,
                   boolean isDigitallyMarginalized, boolean isMulticultural, String utilityBillDelinquency,
                   boolean hasFinancialArrears) {
        this.id = id;
        this.name = name;
        this.age = age;
        this.regionCode = regionCode;
        this.regionName = regionName;
        this.address = address;
        this.income = income;
        this.powerUsage = powerUsage;
        this.zScores = zScores;
        this.eviScore = eviScore;
        this.isAnomaly = isAnomaly;
        this.hasChronicDisease = hasChronicDisease;
        this.isSingleHousehold = isSingleHousehold;
        this.familyType = familyType;
        this.housingType = housingType;
        this.insulationGrade = insulationGrade;
        this.hasVoucher = hasVoucher;
        this.voucherUtilizationRate = voucherUtilizationRate;
        this.isBasicLivelihoodRecipient = isBasicLivelihoodRecipient;
        this.heatingCoolingQuality = heatingCoolingQuality;
        this.energyUsagePattern = energyUsagePattern;
        this.isNewApartmentGoodInsulation = isNewApartmentGoodInsulation;
        this.isDisabled = isDisabled;
        this.hasWelfareCenterAccessDifficulty = hasWelfareCenterAccessDifficulty;
        this.isDigitallyMarginalized = isDigitallyMarginalized;
        this.isMulticultural = isMulticultural;
        this.utilityBillDelinquency = utilityBillDelinquency;
        this.hasFinancialArrears = hasFinancialArrears;
    }

    // Copy constructor
    public UserDto(UserDto other) {
        this.id = other.id;
        this.name = other.name;
        this.age = other.age;
        this.regionCode = other.regionCode;
        this.regionName = other.regionName;
        this.address = other.address;
        this.income = other.income;
        this.powerUsage = other.powerUsage;
        this.zScores = other.zScores;
        this.eviScore = other.eviScore;
        this.isAnomaly = other.isAnomaly;
        this.hasChronicDisease = other.hasChronicDisease;
        this.isSingleHousehold = other.isSingleHousehold;
        this.familyType = other.familyType;
        this.housingType = other.housingType;
        this.insulationGrade = other.insulationGrade;
        this.hasVoucher = other.hasVoucher;
        this.voucherUtilizationRate = other.voucherUtilizationRate;
        this.isBasicLivelihoodRecipient = other.isBasicLivelihoodRecipient;
        this.heatingCoolingQuality = other.heatingCoolingQuality;
        this.energyUsagePattern = other.energyUsagePattern;
        this.isNewApartmentGoodInsulation = other.isNewApartmentGoodInsulation;
        this.isDisabled = other.isDisabled;
        this.hasWelfareCenterAccessDifficulty = other.hasWelfareCenterAccessDifficulty;
        this.isDigitallyMarginalized = other.isDigitallyMarginalized;
        this.isMulticultural = other.isMulticultural;
        this.utilityBillDelinquency = other.utilityBillDelinquency;
        this.hasFinancialArrears = other.hasFinancialArrears;
    }
}