package com.example.evidashboard.service;

import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.HashMap;

@Service
public class EviCalculatorService {

    // Constants for Z1
    private static final double Z1_DEVIATION_MULTIPLIER = 100.0;

    // Constants for Z2
    private static final double Z2_INCOME_SCORE_MULTIPLIER = 100.0;
    private static final double Z2_WELFARE_BONUS_MAX = 10.0;
    private static final double Z2_WELFARE_BONUS_DIVISOR = 1000.0;

    // Constants for Z3
    private static final double Z3_CHRONIC_DISEASE_SCORE = 10.0;
    private static final double Z3_SINGLE_HOUSEHOLD_SCORE = 5.0;

    // Constants for Z4
    private static final int Z4_TRANSACTION_THRESHOLD_HIGH = 72;
    private static final int Z4_TRANSACTION_THRESHOLD_MEDIUM = 48;
    private static final int Z4_TRANSACTION_THRESHOLD_LOW = 24;
    private static final double Z4_SCORE_HIGH = 100.0;
    private static final double Z4_SCORE_MEDIUM = 70.0;
    private static final double Z4_SCORE_LOW = 30.0;
    private static final double Z4_SCORE_DEFAULT = 0.0;

    // Constants for HEI
    private static final String HOUSING_TYPE_ROOFTOP = "옥탑";
    private static final String HOUSING_TYPE_BASEMENT = "반지하";
    private static final String HOUSING_TYPE_DETACHED = "단독주택";
    private static final double HEI_HOUSING_TYPE_HIGH_RISK_SCORE = 30.0;
    private static final double HEI_HOUSING_TYPE_MEDIUM_RISK_SCORE = 10.0;
    private static final double HEI_INSULATION_GRADE_MULTIPLIER = 5.0;
    private static final int HEI_INSULATION_GRADE_MAX = 5;

    // Constants for AUI
    private static final double AUI_VOUCHER_UTILIZATION_THRESHOLD = 0.5;
    private static final double AUI_LOW_UTILIZATION_SCORE = 50.0;
    private static final double AUI_NO_VOUCHER_SCORE = 20.0;
    private static final double AUI_DEFAULT_SCORE = 0.0;

    // Default weights for EVI calculation
    private static final String WEIGHT_Z1 = "w1";
    private static final String WEIGHT_Z2 = "w2";
    private static final String WEIGHT_Z3 = "w3";
    private static final String WEIGHT_Z4 = "w4";
    private static final String WEIGHT_HEI = "w_hei";
    private static final String WEIGHT_AHS = "w_ahs";
    private static final String WEIGHT_AUI = "w_aui";
    private static final double DEFAULT_WEIGHT_Z1 = 0.25;
    private static final double DEFAULT_WEIGHT_Z2 = 0.15;
    private static final double DEFAULT_WEIGHT_Z3 = 0.15;
    private static final double DEFAULT_WEIGHT_Z4 = 0.15;
    private static final double DEFAULT_WEIGHT_HEI = 0.1;
    private static final double DEFAULT_WEIGHT_AHS = 0.1;
    private static final double DEFAULT_WEIGHT_AUI = 0.1;


    public double calculateZ1(double userPowerUsage, double avgPowerUsageForRegion) {
        // 지역 평균 사용량 대비 개인 사용량의 편차를 계산
        double deviation = avgPowerUsageForRegion > 0 ? (userPowerUsage - avgPowerUsageForRegion) / avgPowerUsageForRegion * Z1_DEVIATION_MULTIPLIER : 0;
        
        // 편차가 음수일 경우(평균보다 적게 사용) 그 절댓값을 점수로 사용 -> 에너지 사용을 줄이고 있을 가능성
        return deviation < 0 ? -deviation : 0;
    }

    public double calculateZ2(double userIncome, double averageIncome, int totalWelfareCountInRegion) {
        double incomeRatio = averageIncome > 0 ? userIncome / averageIncome : 1;
        double score = (1 - incomeRatio) * Z2_INCOME_SCORE_MULTIPLIER;

        // 지역의 복지할인 총 가구 수에 비례하여 점수 가산 (최대 10점)
        // 예: 10000가구 이상이면 최대 가산점
        double welfareBonus = Math.min(Z2_WELFARE_BONUS_MAX, (double) totalWelfareCountInRegion / Z2_WELFARE_BONUS_DIVISOR);
        score += welfareBonus;

        return Math.min(100, score);
    }

    public double calculateZ3(double seniorRatio, boolean hasChronicDisease, boolean isSingleHousehold) {
        double score = seniorRatio;
        if (hasChronicDisease) score += Z3_CHRONIC_DISEASE_SCORE;
        if (isSingleHousehold) score += Z3_SINGLE_HOUSEHOLD_SCORE;
        return Math.min(100, score);
    }

    public double calculateZ4(int hoursSinceLastTransaction) {
        if (hoursSinceLastTransaction > Z4_TRANSACTION_THRESHOLD_HIGH) return Z4_SCORE_HIGH;
        if (hoursSinceLastTransaction > Z4_TRANSACTION_THRESHOLD_MEDIUM) return Z4_SCORE_MEDIUM;
        if (hoursSinceLastTransaction > Z4_TRANSACTION_THRESHOLD_LOW) return Z4_SCORE_LOW;
        return Z4_SCORE_DEFAULT;
    }

    public double calculateHEI(String housingType, int insulationGrade) {
        double score = 0;
        if (HOUSING_TYPE_ROOFTOP.equals(housingType) || HOUSING_TYPE_BASEMENT.equals(housingType)) {
            score += HEI_HOUSING_TYPE_HIGH_RISK_SCORE;
        } else if (HOUSING_TYPE_DETACHED.equals(housingType)) {
            score += HEI_HOUSING_TYPE_MEDIUM_RISK_SCORE;
        }
        score += (HEI_INSULATION_GRADE_MAX - insulationGrade) * HEI_INSULATION_GRADE_MULTIPLIER;
        return Math.min(100, score);
    }

    public double calculateAHS(double shelterAccessScore) {
        return shelterAccessScore;
    }

    public double calculateAUI(boolean hasVoucher, double voucherUtilizationRate) {
        if (hasVoucher && voucherUtilizationRate < AUI_VOUCHER_UTILIZATION_THRESHOLD) return AUI_LOW_UTILIZATION_SCORE;
        if (!hasVoucher) return AUI_NO_VOUCHER_SCORE;
        return AUI_DEFAULT_SCORE;
    }

    public double calculateEVI(double z1, double z2, double z3, double z4, double hei, double ahs, double aui, Map<String, Double> customWeights) {
        Map<String, Double> weights = new HashMap<>();
        if (customWeights != null && !customWeights.isEmpty()) {
            weights.putAll(customWeights);
        } else {
            weights.put(WEIGHT_Z1, DEFAULT_WEIGHT_Z1);
            weights.put(WEIGHT_Z2, DEFAULT_WEIGHT_Z2);
            weights.put(WEIGHT_Z3, DEFAULT_WEIGHT_Z3);
            weights.put(WEIGHT_Z4, DEFAULT_WEIGHT_Z4);
            weights.put(WEIGHT_HEI, DEFAULT_WEIGHT_HEI);
            weights.put(WEIGHT_AHS, DEFAULT_WEIGHT_AHS);
            weights.put(WEIGHT_AUI, DEFAULT_WEIGHT_AUI);
        }
        
        double eviScore = (z1 * weights.getOrDefault(WEIGHT_Z1, DEFAULT_WEIGHT_Z1))
                        + (z2 * weights.getOrDefault(WEIGHT_Z2, DEFAULT_WEIGHT_Z2))
                        + (z3 * weights.getOrDefault(WEIGHT_Z3, DEFAULT_WEIGHT_Z3))
                        + (z4 * weights.getOrDefault(WEIGHT_Z4, DEFAULT_WEIGHT_Z4))
                        + (hei * weights.getOrDefault(WEIGHT_HEI, DEFAULT_WEIGHT_HEI))
                        + (ahs * weights.getOrDefault(WEIGHT_AHS, DEFAULT_WEIGHT_AHS))
                        + (aui * weights.getOrDefault(WEIGHT_AUI, DEFAULT_WEIGHT_AUI));
        return Math.min(100, Math.max(0, eviScore));
    }
}