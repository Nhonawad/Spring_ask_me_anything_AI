package com.example.AiSpringBootJ.controller;

import com.example.AiSpringBootJ.service.AiService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class AiController {
    private final AiService aiService;

    public AiController(AiService aiService){
        this.aiService = aiService;
    }

    @GetMapping("/ask/{request}")
    public String getResponseFromAi(@PathVariable String request){
        return aiService.getAiResponse(request);
    }

}
