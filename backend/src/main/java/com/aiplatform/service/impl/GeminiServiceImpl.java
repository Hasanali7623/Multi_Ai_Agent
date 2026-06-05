package com.aiplatform.service.impl;

import com.aiplatform.service.GeminiService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;
import java.util.Map;
import java.util.List;

@Service
public class GeminiServiceImpl implements GeminiService {

    @Value("${gemini.api.key}")
    private String apiKey;

    @Value("${gemini.api.url}")
    private String apiUrl;

    @Override
    public String generateResponse(String prompt) {
        // Guard: if the API key is clearly a placeholder, return a clear message
        // Note: Google AI Studio may issue keys starting with 'AIza' OR 'AQ.' depending on account/project
        if (apiKey == null || apiKey.isBlank() || apiKey.startsWith("YOUR_")) {
            return "⚠️ Gemini API key is not configured. Please add a valid API key from https://aistudio.google.com/app/apikey to application.properties.";        }

        RestTemplate restTemplate = new RestTemplate();
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        String requestBody;
        try {
            Map<String, Object> textPart = Map.of("text", prompt);
            Map<String, Object> partContainer = Map.of("parts", List.of(textPart));
            Map<String, Object> contentContainer = Map.of("contents", List.of(partContainer));
            requestBody = new com.fasterxml.jackson.databind.ObjectMapper().writeValueAsString(contentContainer);
        } catch (Exception e) {
            System.err.println("JSON serialization failed: " + e.getMessage());
            // Fallback manual escape
            String escapedPrompt = prompt
                    .replace("\\", "\\\\")
                    .replace("\"", "\\\"")
                    .replace("\n", "\\n")
                    .replace("\r", "\\r")
                    .replace("\t", "\\t");
            requestBody = "{\"contents\":[{\"parts\":[{\"text\":\"" + escapedPrompt + "\"}]}]}";
        }

        HttpEntity<String> request = new HttpEntity<>(requestBody, headers);
        try {
            ResponseEntity<Map> response = restTemplate.postForEntity(
                    apiUrl + "?key=" + apiKey, request, Map.class);

            Map<String, Object> body = response.getBody();
            if (body != null && body.containsKey("candidates")) {
                List<Map<String, Object>> candidates = (List<Map<String, Object>>) body.get("candidates");
                if (candidates != null && !candidates.isEmpty()) {
                    Map<String, Object> content = (Map<String, Object>) candidates.get(0).get("content");
                    if (content != null) {
                        List<Map<String, Object>> parts = (List<Map<String, Object>>) content.get("parts");
                        if (parts != null && !parts.isEmpty()) {
                            return (String) parts.get(0).get("text");
                        }
                    }
                }
            }
            return "I received an empty response from the AI. Please try again.";

        } catch (HttpClientErrorException e) {
            String body = e.getResponseBodyAsString();
            System.err.println("Gemini API HTTP error " + e.getStatusCode() + ": " + body);
            if (e.getStatusCode().value() == 429) {
                return "⚠️ Gemini API rate limit exceeded. Your API key has hit its quota. Please wait a moment and try again, or use a different API key from https://aistudio.google.com/app/apikey";
            }
            if (e.getStatusCode().value() == 400 || e.getStatusCode().value() == 403) {
                return "⚠️ Gemini API key is invalid or expired. Please update your API key in application.properties with a valid key from https://aistudio.google.com/app/apikey";
            }
            return "⚠️ Gemini API error (" + e.getStatusCode() + "): " + e.getStatusText();
        } catch (Exception e) {
            System.err.println("Gemini API call failed: " + e.getMessage());
            return "⚠️ Failed to reach the AI service. Please check your network and API key configuration.";
        }
    }
}
