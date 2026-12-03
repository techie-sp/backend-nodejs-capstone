# User Stories - SecondChance

## Template

**Title:** <short name>

**As a** <type of user>
**I want** <goal>
**So that** <benefit>

**Acceptance criteria:**
- [ ] Given <context>, when <action>, then <outcome>

**Label:** new | icebox | technical debt | backlog

---

## Stories

### 1. Register an account (new)
**As a** visitor **I want** to register with my name, email and password **so that** I can post and manage items.
- [ ] Given a new email, when I submit the form, then I receive an auth token.
- [ ] Given an existing email, then I see an error.

### 2. Log in (new)
**As a** registered user **I want** to log in **so that** I can access my account.
- [ ] Correct credentials return a token; wrong ones return an error.

### 3. Browse all items (new)
**As a** visitor **I want** to see all available items **so that** I can find something I need.
- [ ] The main page lists every item with name, category and condition.

### 4. View item details (backlog)
**As a** visitor **I want** to open an item **so that** I can read its full description.
- [ ] GET /api/secondchance/items/:id returns the item or a 404.

### 5. Search by category and condition (backlog)
**As a** visitor **I want** to filter items by name, category, condition and age **so that** I find relevant items quickly.
- [ ] GET /api/secondchance/search returns only matching items.

### 6. Post an item with a photo (backlog)
**As a** logged-in user **I want** to upload an item with a photo **so that** others can claim it.
- [ ] POST /api/secondchance/items accepts a file and returns the new item.

### 7. Update profile (icebox)
**As a** logged-in user **I want** to update my name **so that** my profile stays accurate.
- [ ] PUT /api/auth/update changes first and last name.

### 8. Sentiment analysis on comments (icebox)
**As a** moderator **I want** comments scored for sentiment **so that** I can spot negative feedback.
- [ ] POST /sentiment returns a score and positive/neutral/negative label.

### 9. Add automated API tests (technical debt)
**As a** developer **I want** integration tests for the API **so that** regressions are caught in CI.
- [ ] CI runs tests against a test database on every push.

### 10. Centralise error handling (technical debt)
**As a** developer **I want** a shared Express error handler **so that** routes stop repeating try/catch logic.
- [ ] All routes return errors in one consistent JSON format.
