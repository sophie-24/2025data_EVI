package com.example.evidashboard.service;

import com.example.evidashboard.dto.KepcoApiResponseDto;
import com.example.evidashboard.dto.KepcoPowerUsageDto;
import com.example.evidashboard.dto.KepcoWelfareApiResponseDto;
import com.example.evidashboard.dto.KepcoWelfareDto;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.function.Function;

@Service
public class ExternalApiService {

    private final RestTemplate restTemplate;

    @Value("${api.kepco.key:}")
    private String kepcoApiKey;

    private static final String KEPCO_POWER_USAGE_URL = "https://bigdata.kepco.co.kr/openapi/v1/powerUsage/contractType.do";
    private static final String KEPCO_WELFARE_URL = "https://bigdata.kepco.co.kr/openapi/v1/welfareDiscount.do";
    private static final String SEOUL_METRO_CD = "11";
    private static final String RESIDENTIAL_CNTR_CD = "100";
    private static final String RETURN_TYPE_JSON = "json";

    public ExternalApiService() {
        this.restTemplate = new RestTemplate();
    }

    public KepcoPowerUsageDto getResidentialPowerUsage(String year, String month, String cityCd) {
        List<KepcoPowerUsageDto> resultList = fetchKepcoData(
                KEPCO_POWER_USAGE_URL,
                Map.of("year", year, "month", month, "metroCd", SEOUL_METRO_CD, "cityCd", cityCd, "cntrCd", RESIDENTIAL_CNTR_CD),
                KepcoApiResponseDto.class,
                KepcoApiResponseDto::getData,
                "Power Usage"
        );

        return (resultList != null && !resultList.isEmpty()) ? resultList.get(0) : null;
    }

    public List<KepcoWelfareDto> getWelfareDiscountInfo(String year, String month, String cityCd) {
        return fetchKepcoData(
                KEPCO_WELFARE_URL,
                Map.of("year", year, "month", month, "metroCd", SEOUL_METRO_CD, "cityCd", cityCd),
                KepcoWelfareApiResponseDto.class,
                KepcoWelfareApiResponseDto::getData,
                "Welfare"
        );
    }

    private <T, R> List<T> fetchKepcoData(@NonNull String url, @NonNull Map<String, String> params,
                                          @NonNull Class<R> responseClass,
                                          @NonNull Function<R, List<T>> dataExtractor,
                                          @NonNull String apiName) {
        if (kepcoApiKey == null || kepcoApiKey.isEmpty()) {
            System.err.println("KEPCO API key is not configured. Skipping API call for " + apiName);
            return Collections.emptyList();
        }

        try {
            UriComponentsBuilder builder = UriComponentsBuilder.fromHttpUrl(url)
                    .queryParam("apiKey", kepcoApiKey)
                    .queryParam("returnType", RETURN_TYPE_JSON);
            params.forEach(builder::queryParam);

            HttpHeaders headers = new HttpHeaders();
            headers.setAccept(Collections.singletonList(MediaType.APPLICATION_JSON));
            headers.set("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64)");
            HttpEntity<String> entity = new HttpEntity<>(headers);

            ResponseEntity<R> response = restTemplate.exchange(
                    builder.toUriString(),
                    HttpMethod.GET,
                    entity,
                    responseClass
            );

            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                List<T> data = dataExtractor.apply(response.getBody());
                return data != null ? data : Collections.emptyList();
            }

        } catch (HttpClientErrorException e) {
            if (e.getStatusCode().value() != 406) { // Silently ignore "Not Acceptable"
                System.err.printf("HTTP error fetching KEPCO %s API data for params %s: %s - %s%n",
                        apiName, params, e.getStatusCode(), e.getMessage());
            }
        } catch (RestClientException e) {
            System.err.printf("Error fetching KEPCO %s API data for params %s: %s%n",
                    apiName, params, e.getMessage());
        } catch (Exception e) {
            System.err.printf("Unexpected error fetching KEPCO %s API data for params %s: %s%n",
                    apiName, params, e.getMessage());
        }

        return Collections.emptyList();
    }
}
