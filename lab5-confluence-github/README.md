# Lab 5 - Confluence for Sprint Documentation & GitHub for Bug Management

This lab is a **process/tool lab** — it does not involve writing standalone code files,
but does include code snippets to be applied to existing projects.

## Prerequisites
- Confluence account linked to Jira
- GitHub repositories: `book-management-api` and `user-management-api`
- GitHub for Jira app installed

## Part 1: Confluence Setup
1. Create Confluence Spaces: BMDOC and UMDOC
2. Link spaces to Jira projects
3. Create sprint documentation pages with sections for:
   - Sprint Goal
   - Sprint Plan (embed Jira issues)
   - Daily Stand-Up Notes
   - Retrospective

## Part 2: GitHub Integration
1. Install "GitHub for Jira" from Atlassian Marketplace
2. Connect `book-management-api` to BMS project
3. Connect `user-management-api` to UMS project

## Bug Fix Code Snippets

### Spring Boot - Fix for POST /api/books 500 Error (BMS-124)
Apply this to `BookController.java`:

```java
@PostMapping
public ResponseEntity<Book> createBook(@RequestBody Book book) {
    if (book.getTitle() == null || book.getAuthor() == null) {
        return ResponseEntity.badRequest().build();
    }
    return ResponseEntity.ok(bookService.saveBook(book));
}
```

### Express.js - Fix for Duplicate Emails (UMS-123)
Apply this to `app.js`:

```javascript
app.post("/api/users", (req, res) => {
  const { name, email } = req.body;
  const existingUser = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
  if (existingUser) {
    return res.status(400).json({ message: "Email already exists" });
  }
  const result = db.prepare("INSERT INTO users (name, email) VALUES (?, ?)").run(name, email);
  const newUser = db.prepare("SELECT * FROM users WHERE id = ?").get(result.lastInsertRowid);
  res.status(201).json(newUser);
});
```

## Workflow
1. Log bug in Jira → Create GitHub issue from Jira → Fix on branch → Commit with issue ref → PR → Merge → Jira auto-updates
2. Document bug fixes in Confluence Post-Mortem pages

## Lab Tasks
- **Lab 1**: Document Sprint 1 retrospective for UMS in Confluence
- **Lab 2**: Log UMS duplicate email bug, fix in GitHub, verify
- **Lab 3**: Embed Xray/Zephyr test coverage report in Confluence
