package com.smartinvest.dto;

public class InvestmentResponse {

    private String recommendation;

    public InvestmentResponse() {
    }

    public InvestmentResponse(String recommendation) {
        this.recommendation = recommendation;
    }

    public String getRecommendation() {
        return recommendation;
    }

    public void setRecommendation(String recommendation) {
        this.recommendation = recommendation;
    }
}