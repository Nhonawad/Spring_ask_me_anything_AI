package com.example.AiSpringBootJ.service;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;


@Service
public class AiService {
    private final ChatClient chatClient;

    public AiService(ChatClient.Builder builder){
        this.chatClient = builder.build();
    }

    public String getAiResponse(String request){
        String response = chatClient.prompt(request).call().content();
        return response;
    }
}