# Labs 1–8: Software Testing with Spring Boot & Express.js

## Overview

| Lab | Topic | Technologies |
|-----|-------|-------------|
| Lab 1 | Unit Testing | JUnit, Mockito, Mocha, Chai, Supertest |
| Lab 2 | Integration Testing | H2, Spring Data JPA, SQLite |
| Lab 3 | E2E Testing | Cypress, React, Axios |
| Lab 4 | Jira/Xray/Zephyr | Jira (process lab) |
| Lab 5 | Confluence + GitHub | Confluence, GitHub (process lab) |
| Lab 6 | Stress Testing | Apache JMeter |
| Lab 7 | AI in Testing | ChatGPT, Katalon TestOps |
| Lab 8 | Dart AI + Scrum | Dart AI, Jira, GitHub |

## Structure

```
labs/
├── lab1-unit-testing/
│   ├── spring-boot/        ← Spring Boot project (Maven)
│   └── express-user-api/   ← Node.js project
├── lab2-integration-testing/
│   ├── spring-boot/        ← Spring Boot + H2 JPA
│   └── express-user-api/   ← Express + SQLite (better-sqlite3)
├── lab3-e2e-testing/
│   ├── spring-boot-backend/  ← CorsConfig only (reuse lab2 backend)
│   ├── spring-boot-frontend/ ← React app + Cypress
│   └── express-frontend/     ← React app + Cypress
├── lab4-jira-xray-zephyr/
│   └── README.md           ← Step-by-step Jira/Xray/Zephyr guide
├── lab5-confluence-github/
│   └── README.md           ← Confluence + GitHub workflow guide
├── lab6-stress-testing/
│   ├── jmeter/             ← JMeter .jmx test plans
│   └── express-user-api/   ← Express with WAL fix + PUT endpoint
├── lab7-ai-testing/
│   └── README.md           ← AI prompts and Katalon TestOps guide
└── lab8-dart-ai/
    └── README.md           ← Dart AI Scrum workflow guide
```

## Getting Started

### Spring Boot (Labs 1 & 2)
```bash
cd lab1-unit-testing/spring-boot
./mvnw spring-boot:run
# Run tests:
./mvnw test
```

### Express.js (Labs 1 & 2)
```bash
cd lab1-unit-testing/express-user-api
npm install
npm test          # unit tests
npm start         # start server
```

### E2E (Lab 3)
```bash
# 1. Start backend (Spring Boot or Express)
# 2. Start frontend:
cd lab3-e2e-testing/spring-boot-frontend
npm install && npm start
# 3. Run Cypress:
npm run cypress:open
```

### Stress Testing (Lab 6)
1. Install Apache JMeter from https://jmeter.apache.org
2. Open the .jmx file from `lab6-stress-testing/jmeter/`
3. Start the target API, then run the test plan
