package com.resume.analyzer.service;

import com.resume.analyzer.model.AnalysisResult;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

@Service
public class MLServiceClient {

    @Autowired
    private RestTemplate restTemplate;

    private final String ML_SERVICE_URL = "http://localhost:5000/analyze";

    public AnalysisResult analyzeResume(MultipartFile resume, String jobDescription) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.MULTIPART_FORM_DATA);

        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
        body.add("resume", resume.getResource());
        body.add("job_description", jobDescription);

        HttpEntity<MultiValueMap<String, Object>> requestEntity = new HttpEntity<>(body, headers);

        return restTemplate.postForObject(ML_SERVICE_URL, requestEntity, AnalysisResult.class);
    }
}
