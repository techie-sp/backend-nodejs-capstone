#!/usr/bin/env bash
# Creates the 4 labels and 10 issues. Requires: gh auth login, run inside the repo.
set -e
for l in new icebox backlog; do gh label create "$l" --force >/dev/null; done
gh label create "technical debt" --force >/dev/null

issue() { gh issue create --title "$1" --body "$2" --label "$3"; }

issue "Register an account" "As a visitor I want to register so that I can post and manage items." "new"
issue "Log in" "As a registered user I want to log in so that I can access my account." "new"
issue "Browse all items" "As a visitor I want to see all available items so that I can find something I need." "new"
issue "View item details" "As a visitor I want to open an item to read its full description." "backlog"
issue "Search by category and condition" "As a visitor I want to filter items so that I find relevant ones quickly." "backlog"
issue "Post an item with a photo" "As a logged-in user I want to upload an item with a photo." "backlog"
issue "Update profile" "As a logged-in user I want to update my name." "icebox"
issue "Sentiment analysis on comments" "As a moderator I want comments scored for sentiment." "icebox"
issue "Add automated API tests" "As a developer I want integration tests so regressions are caught in CI." "technical debt"
issue "Centralise error handling" "As a developer I want a shared error handler for consistent responses." "technical debt"
echo "Created labels and issues."
