package com.smartinvest.controller;

import com.smartinvest.dto.InvestmentRequest;
import com.smartinvest.dto.InvestmentResponse;
import com.smartinvest.service.InvestmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/investment")
public class InvestmentController {

    @Autowired
    private InvestmentService investmentService;

    @PostMapping("/recommend")
    public InvestmentResponse recommend(@RequestBody InvestmentRequest request) {
        return investmentService.recommend(request);
    }
}