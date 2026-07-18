package com.smartinvest.service;

import com.smartinvest.dto.InvestmentRequest;
import com.smartinvest.dto.InvestmentResponse;
import org.springframework.stereotype.Service;

@Service
public class InvestmentService {

    public InvestmentResponse recommend(InvestmentRequest request) {

        String recommendation;

        if (request.getRiskLevel().equalsIgnoreCase("LOW")) {

            recommendation =
                    "50% Fixed Deposit\n" +
                    "30% Mutual Funds\n" +
                    "20% Gold";

        } else if (request.getRiskLevel().equalsIgnoreCase("MEDIUM")) {

            recommendation =
                    "50% Mutual Funds\n" +
                    "30% Stocks\n" +
                    "20% Gold";

        } else {

            recommendation =
                    "60% Stocks\n" +
                    "20% Mutual Funds\n" +
                    "10% Gold\n" +
                    "10% Crypto";

        }

        return new InvestmentResponse(recommendation);
    }
}