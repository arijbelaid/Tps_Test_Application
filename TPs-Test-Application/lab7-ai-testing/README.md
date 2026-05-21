# Lab 7 - Using AI and AI Tools in Software Testing

This lab demonstrates using AI (ChatGPT, Katalon TestOps) to generate
test plans, test cases, and user story sub-tasks.

## Recommended Tools
- **ChatGPT / Grok**: General-purpose AI for generating test artifacts
- **Katalon TestOps**: AI-powered test management with Jira integration
- **Testim / Mabl / Functionize**: AI-driven test automation alternatives

## Sample AI Prompts

### Generate a Test Plan
```
Create a test plan for a Spring Boot REST API project called "Book Management API"
with endpoints GET /api/books, GET /api/books/{id}, and POST /api/books.
The project uses an H2 in-memory database and is part of a Scrum workflow in Jira.
Include: scope, objectives, test strategy, environment, schedule, and deliverables.
```

### Generate Test Cases
```
Generate test cases for a Spring Boot REST API endpoint GET /api/books
that returns a list of books from an H2 database.
Include: test case ID, title, description, preconditions, steps,
expected result, and priority.
Also generate test cases for POST /api/books with valid and invalid inputs.
```

### Generate User Story Sub-Tasks
```
Generate sub-tasks for the Jira user story:
"As a librarian, I want to add a new book to the catalog so that it's available for users"
in a Spring Boot project.
Include: sub-task titles, descriptions, and estimated effort in hours.
```

## Expected AI Output for Test Cases

| ID | Title | Priority |
|----|-------|----------|
| TC-BK-001 | Verify GET /api/books returns all books | High |
| TC-BK-002 | Verify POST /api/books with valid data | High |
| TC-BK-003 | Verify POST /api/books with missing title | Medium |
| TC-BK-004 | Verify GET /api/books/{id} returns correct book | High |
| TC-BK-005 | Verify GET /api/books/{id} returns 404 for unknown ID | Medium |

## Lab Tasks
- **Lab 1**: Use AI to generate test plan for UMS Express.js project
- **Lab 2**: Generate test cases for PUT /api/users/:id endpoint
- **Lab 3**: Generate sub-tasks for "View All Users" story and add to Jira
