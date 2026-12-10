# Project instructions for AI coding assistants

This is **Crew**, a small shift-scheduling app used as the shared exercise
project for the "AI-Native Software Engineering with Claude Code --
At Company Scale" course.

Before making changes, check:

- `.ai-policy.yml` -- what this assistant is and isn't allowed to touch
  in this repository.
- `config/permissions.yml` -- the capability scope for each agent role.
- `ai-config/skills/` -- written-down procedures for recurring tasks.
  Check here before improvising a pattern that might already exist.

## Stack

- `backend/` -- Express API, in-memory data, `node --test` for tests.
- `frontend/` -- React (Vite), talks to the backend over `/api`.

## House rules

- Prefer small, reviewable commits over large sweeping changes --
  especially inside `backend/src/services/`, which is this project's
  deliberately under-tested legacy module (see Part 8 of the course).
- Add or update a test for any change to `backend/src/services/
  payCalculator.js`. It currently has thin coverage on purpose; don't
  make that worse.
