package com.example.evidashboard.controller;

import com.example.evidashboard.dto.DashboardDataDto;
import com.example.evidashboard.dto.RegionDto;
import com.example.evidashboard.dto.UserDto;
import com.example.evidashboard.dto.PowerUsageDto;
import com.example.evidashboard.dto.ZScoresDto;
import com.example.evidashboard.dto.WeatherDto;
import com.example.evidashboard.service.EviCalculatorService;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.ClassPathResource;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import java.util.Random;
import java.util.HashMap;
import java.util.LinkedHashMap;

@RestController
@RequestMapping("/api")
public class ApiController {

    @Autowired
    private EviCalculatorService eviCalculatorService;

    private List<DashboardDataDto> defaultDashboardDataCache = null;
    private List<UserDto> userCache = null;
    private List<RegionDto> regionCache = null;

    @GetMapping("/clearcache")
    public ResponseEntity<String> clearCache() {
        defaultDashboardDataCache = null;
        userCache = null;
        regionCache = null;
        return ResponseEntity.ok("Cache has been cleared.");
    }

    @GetMapping("/dashboard")
    public List<DashboardDataDto> getDashboardData() {
        if (defaultDashboardDataCache != null) {
            return defaultDashboardDataCache;
        }
        List<DashboardDataDto> data = generateDashboardData(null);
        this.defaultDashboardDataCache = data;
        return data;
    }

    @PostMapping("/dashboard/simulate")
    public List<DashboardDataDto> simulateDashboardData(@RequestBody Map<String, Double> customWeights) {
        // For simulation, we should not cache the result.
        return generateDashboardData(customWeights);
    }

    @GetMapping("/mock-data-summary")
    public Map<String, Object> getMockDataSummary() {
        List<UserDto> users = getUsers();
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("totalUsers", users.size());

        summary.put("usersByIncome", users.stream()
            .collect(Collectors.groupingBy(
                user -> {
                    double income = user.getIncome();
                    if (income <= 1500) return "1500만원 이하";
                    if (income <= 3000) return "1501만원 - 3000만원";
                    if (income <= 5000) return "3001만원 - 5000만원";
                    if (income <= 8000) return "5001만원 - 8000만원";
                    return "8000만원 초과";
                },
                Collectors.counting()
            ))
        );

        summary.put("usersByFamilyType", users.stream()
            .collect(Collectors.groupingBy(UserDto::getFamilyType, Collectors.counting()))
        );

        summary.put("usersByHousingType", users.stream()
            .collect(Collectors.groupingBy(UserDto::getHousingType, Collectors.counting()))
        );
        
        summary.put("usersByRegion", users.stream()
        .collect(Collectors.groupingBy(UserDto::getRegionName, Collectors.counting()))
    );

        return summary;
    }


    private List<DashboardDataDto> generateDashboardData(Map<String, Double> customWeights) {
        try {
            List<RegionDto> regions = getRegions(); // Use cached regions
            List<UserDto> users = getUsers(); // Use cached users
            Random rand = new Random();

            if (regions == null || regions.isEmpty()) {
                System.err.println("Warning: No regions generated, returning empty list");
                return new ArrayList<>();
            }

            Map<String, Integer> transactions = generateTransactions(users);
            List<WeatherDto> weather = generateWeather(regions);

            Map<String, Double> avgUsageMap = new HashMap<>();
            Map<String, Integer> welfareCountMap = new HashMap<>();

            for (RegionDto region : regions) {
                if (region == null || region.getCode() == null) continue;
                // Replace external API calls with random data
                avgUsageMap.put(region.getCode(), 250.0 + (rand.nextDouble() * 100.0)); // Random usage between 250-350
                welfareCountMap.put(region.getCode(), 50 + (rand.nextInt(100))); // Random count between 50-150
            }

            Map<String, List<UserDto>> usersByRegion = users.stream()
                .filter(u -> u != null && u.getRegionCode() != null)
                .collect(Collectors.groupingBy(UserDto::getRegionCode));

            List<DashboardDataDto> dashboardDataList = regions.stream()
                .filter(region -> region != null && region.getCode() != null)
                .map(region -> {
                    List<UserDto> regionUsers = usersByRegion.getOrDefault(region.getCode(), new ArrayList<>()).stream()
                        .map(user -> {
                            // Create a new user object for modification to avoid changing the cache
                            UserDto processedUser = new UserDto(user);
                            try {
                                int hours = transactions.getOrDefault(processedUser.getId(), 0);
                                double avgUsage = avgUsageMap.getOrDefault(processedUser.getRegionCode(), 300.0);
                                int totalWelfareCount = welfareCountMap.getOrDefault(processedUser.getRegionCode(), 0);
                                double currentUsage = processedUser.getPowerUsage() != null ? processedUser.getPowerUsage().getCurrent() : 300.0;

                                double z1 = eviCalculatorService.calculateZ1(currentUsage, avgUsage);
                                double z2 = eviCalculatorService.calculateZ2(processedUser.getIncome(), region.getAverageIncome(), totalWelfareCount);
                                double z3 = eviCalculatorService.calculateZ3(region.getSeniorRatio(), processedUser.isHasChronicDisease(), processedUser.isSingleHousehold());
                                double z4 = eviCalculatorService.calculateZ4(hours);
                                double hei = eviCalculatorService.calculateHEI(processedUser.getHousingType(), processedUser.getInsulationGrade());
                                double ahs = eviCalculatorService.calculateAHS(region.getShelterAccessScore());
                                double aui = eviCalculatorService.calculateAUI(processedUser.isHasVoucher(), processedUser.getVoucherUtilizationRate());
                                double evi = eviCalculatorService.calculateEVI(z1, z2, z3, z4, hei, ahs, aui, customWeights);

                                processedUser.setZScores(new ZScoresDto(z1, z2, z3, z4));
                                processedUser.setEviScore(evi);
                                processedUser.setAnomaly(z4 > 0);
                                return processedUser;
                            } catch (Exception e) {
                                System.err.println("Error processing user " + processedUser.getId() + ": " + e.getMessage());
                                return processedUser; // Return user with default scores
                            }
                        })
                        .sorted((a, b) -> Double.compare(b.getEviScore(), a.getEviScore()))
                        .collect(Collectors.toList());

                    double regionEvi = regionUsers.stream().mapToDouble(UserDto::getEviScore).average().orElse(0.0);
                    long vulnerableCount = regionUsers.stream().filter(u -> u.getEviScore() > 70).count();
                    long anomalyCount = regionUsers.stream().filter(UserDto::isAnomaly).count();

                    WeatherDto regionWeather = weather.stream().filter(w -> w.getRegionCode().equals(region.getCode())).findFirst().orElse(null);

                    // Defensive check for null zScores before returning
                    if (regionUsers.stream().anyMatch(u -> u.getZScores() == null)) {
                        System.err.println("CRITICAL: A user with null zScores is about to be sent for region " + region.getCode());
                    }

                    return new DashboardDataDto(
                        region.getCode(), region.getName(), region.getAverageIncome(), region.getSeniorRatio(),
                        region.getGeojson(), regionWeather, regionEvi, vulnerableCount, anomalyCount,
                        regionUsers, 0, 0, 0 // HEI, AHS, AUI for region can be calculated if needed
                    );
                }).collect(Collectors.toList());
            return dashboardDataList;
        } catch (Exception e) {
            System.err.println("Error generating dashboard data: " + e.getMessage());
            e.printStackTrace();
            return new ArrayList<>();
        }
    }

    private synchronized List<RegionDto> getRegions() {
        if (regionCache == null) {
            regionCache = generateRegions();
        }
        return regionCache;
    }

    private List<RegionDto> generateRegions() {
        List<RegionDto> regions = new ArrayList<>();
        ObjectMapper mapper = new ObjectMapper();
        Map<String, JsonNode> geometries = new HashMap<>();

        try (InputStream is = new ClassPathResource("seoul_districts.geojson").getInputStream()) {
            JsonNode root = mapper.readTree(is);
            JsonNode features = root.get("features");
            for (JsonNode feature : features) {
                String name = feature.get("properties").get("name").asText();
                geometries.put(name, feature);
            }
        } catch (Exception e) {
            System.err.println("Error reading GeoJSON file: " + e.getMessage());
            e.printStackTrace();
        }

        regions.add(new RegionDto("11110", "종로구", 3200.0, 22.1, "단독주택", 3, 65.0, geometries.get("종로구")));
        regions.add(new RegionDto("11140", "중구", 3400.0, 23.5, "상가주택", 3, 60.0, geometries.get("중구")));
        regions.add(new RegionDto("11170", "용산구", 3500.0, 18.5, "옥탑", 2, 70.0, geometries.get("용산구")));
        regions.add(new RegionDto("11200", "성동구", 3300.0, 17.2, "아파트", 2, 75.0, geometries.get("성동구")));
        regions.add(new RegionDto("11215", "광진구", 3100.0, 16.5, "다세대주택", 3, 72.0, geometries.get("광진구")));
        regions.add(new RegionDto("11230", "동대문구", 2900.0, 19.8, "단독주택", 4, 68.0, geometries.get("동대문구")));
        regions.add(new RegionDto("11260", "중랑구", 2700.0, 20.5, "다세대주택", 4, 70.0, geometries.get("중랑구")));
        regions.add(new RegionDto("11290", "성북구", 3000.0, 18.9, "단독주택", 3, 75.0, geometries.get("성북구")));
        regions.add(new RegionDto("11305", "강북구", 2500.0, 24.2, "다세대주택", 5, 65.0, geometries.get("강북구")));
        regions.add(new RegionDto("11320", "도봉구", 2600.0, 22.8, "아파트", 3, 70.0, geometries.get("도봉구")));
        regions.add(new RegionDto("11350", "노원구", 2800.0, 17.0, "아파트", 2, 80.0, geometries.get("노원구")));
        
        return regions;
    }

    private synchronized List<UserDto> getUsers() {
        if (userCache == null) {
            userCache = generateUsers();
        }
        return userCache;
    }

    private List<UserDto> generateUsers() {
        List<UserDto> users = new ArrayList<>();
        Random rand = new Random();
        int userId = 1;

        String[][] seoulRegions = {
            {"11110", "종로구"}, {"11140", "중구"}, {"11170", "용산구"}, {"11200", "성동구"},
            {"11215", "광진구"}, {"11230", "동대문구"}, {"11260", "중랑구"}, {"11290", "성북구"},
            {"11305", "강북구"}, {"11320", "도봉구"}, {"11350", "노원구"}
        };
        String[] housingTypes = {"옥탑", "반지하", "단독주택", "아파트", "연립주택", "다세대주택", "영구임대"};
        String[] familyTypes = {"장애인", "다문화가구", "1인가구", "2인가구", "3인가구", "4인가구", "5인가구이상"};

        for (String[] region : seoulRegions) {
            for (String familyType : familyTypes) {
                for (String housingType : housingTypes) {
                    // Create 5 users for each specific combination
                    for (int i = 0; i < 5; i++) {
                        users.add(createUser(userId++, region[0], region[1], housingType, familyType, rand));
                    }
                }
            }
        }
        return users;
    }

    private UserDto createUser(int userId, String regionCode, String regionName, String housingType, String familyType, Random rand) {
        String[] names = {"김", "이", "박", "최", "정", "강", "조", "윤", "장", "임"};
        String name = names[rand.nextInt(names.length)] + " 아무개";
        int age = 20 + rand.nextInt(70); // Age range 20-89

        // Generate more diverse income, skewed towards lower incomes
        // Base income 800, max 8000. Using power of 2 to skew distribution.
        double income = 800 + (Math.pow(rand.nextDouble(), 2) * 7200);

        boolean isDisabled = "장애인".equals(familyType);
        boolean isMulticultural = "다문화가구".equals(familyType);
        boolean isSingleHousehold = "1인가구".equals(familyType);

        int insulationGrade = 1 + rand.nextInt(5);
        boolean hasChronicDisease = rand.nextDouble() < 0.4;
        boolean hasVoucher = rand.nextDouble() < 0.3;
        double voucherUtilizationRate = hasVoucher ? rand.nextDouble() : 0.0;
        double currentUsage = 100 + rand.nextDouble() * 400;
        double normalUsage = currentUsage + (rand.nextDouble() - 0.5) * 200;
        if (normalUsage < 150) normalUsage = 150;

        return new UserDto(
            "user" + String.format("%04d", userId), name, age, regionCode, regionName,
            regionName + " " + (rand.nextInt(100) + 1) + "번지",
            income, new PowerUsageDto(currentUsage, normalUsage), 0, false,
            hasChronicDisease, isSingleHousehold, familyType, housingType, insulationGrade,
            hasVoucher, voucherUtilizationRate, income < 1500, "보통", "안정", false,
            isDisabled, rand.nextDouble() < 0.2, rand.nextDouble() < 0.3, isMulticultural,
            "없음", rand.nextDouble() < 0.2
        );
    }

    private Map<String, Integer> generateTransactions(List<UserDto> users) {
        Map<String, Integer> transactions = new HashMap<>();
        Random rand = new Random();
        for (UserDto user : users) {
            if (user != null && user.getId() != null) {
                transactions.put(user.getId(), rand.nextInt(150));
            }
        }
        return transactions;
    }

    private List<WeatherDto> generateWeather(List<RegionDto> regions) {
        List<WeatherDto> weatherList = new ArrayList<>();
        Random rand = new Random();
        for (RegionDto region : regions) {
            try {
                if (region != null && region.getCode() != null) {
                    double temp = 30 + rand.nextDouble() * 10;
                    String status = temp > 35 ? "폭염경보" : (temp > 33 ? "폭염주의보" : "양호");
                    weatherList.add(new WeatherDto(region.getCode(), status, temp));
                }
            } catch (Exception e) {
                System.err.println("Error generating weather for region: " + e.getMessage());
            }
        }
        return weatherList;
    }
}
