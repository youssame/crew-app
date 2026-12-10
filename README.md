# Crew

A small shift-scheduling app: a React frontend, an Express API, and a
handful of configuration files. It's the shared, hands-on project for the
"AI-Native Software Engineering with Claude Code -- At Company Scale"
course -- every one of the course's nine parts has a matching exercise
here.

## What it does

Crew lists a small team, shows their upcoming shifts, lets you add a new
shift, and calculates what each shift pays (including overtime, a
weekend multiplier, and a lead's bonus). That pay calculation --
`backend/src/services/payCalculator.js` -- is deliberately the project's
legacy module: real rules, thin test coverage, nobody fully trusts it.
That's on purpose. See Part 8.

## Running it locally

Requires Node.js 18+.

```bash
# one-time setup
npm run install:all

# terminal 1
npm run dev:backend      # http://localhost:4000

# terminal 2
npm run dev:frontend     # http://localhost:5173
```

Open `http://localhost:5173`. The frontend talks to the backend through
a dev proxy, so you don't need to configure a base URL.

Run the backend's tests at any point with:

```bash
npm run test:backend
```