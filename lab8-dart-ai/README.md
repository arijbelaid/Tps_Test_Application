# Lab 8 - Using Dart AI for Scrum Agile Project Management

Dart AI (www.itsdart.com) is an AI-powered project management tool
for Scrum Agile workflows.

## Prerequisites
- Dart AI account (free tier at www.itsdart.com)
- Jira projects: BMS and UMS
- GitHub repositories integrated with Jira

## Setup Steps

### 1. Create Projects in Dart AI
- Create "Book Management Scrum" project with Scrum methodology
- Create "User Management Scrum" project
- Add team members and assign Scrum roles

### 2. Integrate with Jira
Go to Settings > Integrations, enter Jira Cloud URL, authenticate,
and sync BMS + UMS projects.

### 3. Integrate with GitHub
Connect `book-management-api` and `user-management-api` repositories.

### 4. Use AI to Enhance the Backlog
In the Backlog view, click "AI Suggestions" and prompt:
```
Suggest additional user stories for the Book Management API
based on CRUD operations and search functionality.
```

## Sprint Planning in Dart AI
- Create Sprint 2 - Book Search (search functionality goal)
- Use "Auto Fill Properties" to generate sub-tasks:
  - Implement GET /api/books?title={title}
  - Add search logic in BookService
  - Write unit tests for search endpoint

## Bug Fix Code Snippet (Spring Boot - BMS-127)
```java
// BookController.java - Fix search returning 404 for invalid titles
@GetMapping("/books")
public ResponseEntity<List<Book>> searchBooks(
        @RequestParam(required = false) String title) {
    List<Book> books = bookService.searchBooks(title);
    if (books.isEmpty() && title != null) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
    }
    return ResponseEntity.ok(books);
}
```

## Lab Tasks
- **Lab 1**: Set up Sprint 2 - User Search in Dart AI for UMS
- **Lab 2**: Generate and export a sprint report to Confluence
- **Lab 3**: Log and resolve duplicate email bug (UMS-125) through Dart AI → Jira → GitHub
