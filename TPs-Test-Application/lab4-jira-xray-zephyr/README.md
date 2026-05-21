# Lab 4 - Jira, Xray & Zephyr for Software Testing and Scrum

This lab is a **process/tool lab** — it does not involve writing code files.
All work is performed inside Jira, Xray, and Zephyr.

## Prerequisites
- Jira Cloud or Server account
- Xray or Zephyr Scale installed from Atlassian Marketplace

## What to Do

### 1. Create Scrum Projects
- **Book Management Scrum (BMS)** — Spring Boot API
- **User Management Scrum (UMS)** — Express.js API

### 2. Build the Product Backlog
Create Epics and Stories as described in the lab document.

| Project | Epic | Story | Story Points |
|---------|------|-------|-------------|
| BMS | Book CRUD Operations | Add a New Book | 3 |
| BMS | Book CRUD Operations | View All Books | 2 |
| UMS | User CRUD Operations | Add a New User | 3 |
| UMS | User CRUD Operations | View All Users | 2 |

### 3. Create Sub-Tasks
For "Add a New Book":
- Implement POST /api/books endpoint
- Validate input data

### 4. Sprint Planning
- Create Sprint 1 with a 2-week duration
- Assign stories to the sprint and set a sprint goal

### 5. Test Management with Xray
- Create Test cases for each story
- Organize into Test Sets and Test Plans
- Create Test Executions and log bugs when tests fail

### 6. Test Management with Zephyr
- Create Test Cases
- Create Test Cycles
- Execute tests and log defects

## Lab Tasks
- **Lab 1**: Add a story for "Search Books by Title" + create Xray test case
- **Lab 2**: Create a Zephyr regression test cycle for UMS Sprint 1
- **Lab 3**: Mark a test case as automated in Xray
