# Brainstorm: Notification Preferences

Date: 2026-07-11

## Discussion

**Q1: What aspect of notification preferences should we focus on — user-facing controls (what channels/types users can toggle), or the underlying system (how preferences are stored, enforced, and propagated to notification-sending services)?**

A1: Email only, daily digest.

**Q2: Should users be able to pick which notification types/categories are included in the digest (e.g., comments, mentions, system alerts), or is it all-or-nothing — one toggle that bundles everything into a single daily email?**

A2: Per-category toggles: comments, mentions, system alerts.

## Converged Scope

- Channel: email only (no SMS, push, in-app, etc. in scope).
- Cadence: daily digest (no real-time/immediate delivery).
- Granularity: per-category toggles for what's included in the digest —
  - Comments
  - Mentions
  - System alerts
