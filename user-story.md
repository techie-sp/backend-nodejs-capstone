# User Story Template

**Title:**
<short name>

**As a** <user role>
**I want** <feature or goal>
**So that** <reason or benefit>

**Details and Assumptions:**
- <document any assumptions or details>

**Acceptance Criteria:**
- Given <context>, when <action>, then <outcome>

---

# User Stories

## 1. Register an account (new)
**As a** visitor **I want** to register with my name, email and password **so that** I can post and manage items.

**Details and Assumptions:**
- Email must be unique; passwords are stored hashed.

**Acceptance Criteria:**
- Given a new email, when I submit the form, then I receive an auth token.
- Given an existing email, then I see an error.

## 2. Log in (new)
**As a** registered user **I want** to log in **so that** I can access my account.

**Details and Assumptions:**
- Login uses email and password and returns a JWT.

**Acceptance Criteria:**
- Given correct credentials, then I receive a token; given wrong ones, then I see an error.

## 3. Browse all items (new)
**As a** visitor **I want** to see all available items **so that** I can find something I need.

**Details and Assumptions:**
- Items are read from the secondChanceItems collection.

**Acceptance Criteria:**
- Given I open the main page, then every item is listed with its name, category and condition.

## 4. View item details (backlog)
**As a** visitor **I want** to open an item **so that** I can read its full description.

**Details and Assumptions:**
- Items are looked up by their id.

**Acceptance Criteria:**
- Given a valid id, then the item is returned; given an unknown id, then a 404 is returned.

## 5. Search by category and condition (backlog)
**As a** visitor **I want** to filter items by name, category, condition and age **so that** I find relevant items quickly.

**Details and Assumptions:**
- Filters can be combined.

**Acceptance Criteria:**
- Given filters, when I search, then only matching items are returned.

## 6. Post an item with a photo (backlog)
**As a** logged-in user **I want** to upload an item with a photo **so that** others can claim it.

**Details and Assumptions:**
- Images are uploaded with multer as the field `file`.

**Acceptance Criteria:**
- Given a valid item and file, then the new item is saved and returned.

## 7. Update profile (icebox)
**As a** logged-in user **I want** to update my name **so that** my profile stays accurate.

**Details and Assumptions:**
- The user is identified by the email header.

**Acceptance Criteria:**
- Given new first and last names, then the profile is updated.

## 8. Sentiment analysis on comments (icebox)
**As a** moderator **I want** comments scored for sentiment **so that** I can spot negative feedback.

**Details and Assumptions:**
- Scoring uses the natural npm package.

**Acceptance Criteria:**
- Given a sentence, then a score and a positive, neutral or negative label are returned.

## 9. Add automated API tests (technical debt)
**As a** developer **I want** integration tests for the API **so that** regressions are caught in CI.

**Details and Assumptions:**
- Tests would run against a test database.

**Acceptance Criteria:**
- Given a push, then CI runs the tests.

## 10. Centralise error handling (technical debt)
**As a** developer **I want** a shared Express error handler **so that** routes stop repeating try/catch logic.

**Details and Assumptions:**
- All errors should use one JSON format.

**Acceptance Criteria:**
- Given any failing route, then the error response has a consistent format.
