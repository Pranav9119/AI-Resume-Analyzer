package com.resume.analyzer.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AnalysisResult {
    private String status;
    private double match_score;
    private List<String> resume_skills;
    private List<String> jd_skills;
    private List<String> missing_skills;
    private String extraction_preview;
}
