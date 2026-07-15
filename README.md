## SpringBoot with AI
Simple Spring Boot example that sends a query to GenAI and returns the model's text response.

## Prerequisites
Java 21
Maven
Google GenAI API key

## Configuration
Set the API key in application.properties(hardcode it) or as an environment variable

spring.ai.google.genai.api-key=${MY_API_KEY}

## Run
mvn spring-boot:run

## UI
Open http://localhost:8080/ in a browser and use the simple web UI (type a query and click "Send").

## EndPoint
GET /api/ask/{request}

## Example
## 1. Input from commandline
   curl -s "http://localhost:8080/api/ask/Tell%20me%20your%20knowledge%20cutoff%20date"
   <img width="572" height="74" alt="image" src="https://github.com/user-attachments/assets/3bc503be-3c3e-4951-9b48-3049c7e8841f" />

## 2.Input from browser:
<img width="1440" height="900" alt="image" src="https://github.com/user-attachments/assets/fc4c9d10-bde4-45c0-9cc0-275d33a36bd3" />

## 3.Input from Postman:
<img width="1034" height="804" alt="image" src="https://github.com/user-attachments/assets/185d7556-bccf-4f27-a2c0-097df266d095" />



