# Saved Searches — Brainstorming

## Overview
Brainstorming notes for a "saved searches" feature: allow users to save a search query for later reuse instead of re-entering it each time.

## Scope clarification

**Q:** What's the primary scope for saved searches — should they be private to each user, or shareable/visible across a team?

**A:** Per-user, server-side. Saved searches are private to each individual user and persisted server-side (not shared across a team, not client-only/local storage).

## Open questions for follow-up
- Data model: where/how saved searches are stored per user (schema, storage backend).
- Limits: max number of saved searches per user, naming/editing, ordering.
- UX: where saved searches surface in the UI (sidebar, dropdown, command palette).
- Lifecycle: expiration, deletion, renaming, updating an existing saved search.
