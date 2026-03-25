package com.resume.analyzer.controller;

import com.resume.analyzer.model.AnalysisResult;
import com.resume.analyzer.service.MLServiceClient;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/resume")
@CrossOrigin(origins = "*")
public class ResumeController {

    @Autowired
    private MLServiceClient mlServiceClient;

    @PostMapping("/analyze")
    public ResponseEntity<AnalysisResult> analyze(
            @RequestParam("resume") MultipartFile resume,
            @RequestParam("job_description") String jobDescription) {
        
        try {
            AnalysisResult result = mlServiceClient.analyzeResume(resume, jobDescription);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).build();
        }
    }
}
