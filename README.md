# Crew

A small shift-scheduling app: a React frontend, an Express API, and a
handful of configuration files. It's the shared, hands-on project for the
"AI-Native Software Engineering with Claude Code -- At Company Scale"
course -- every one of the course's nine parts has a matching exercise
here. See [`EXERCISES.md`](./EXERCISES.md) for the full list.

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

## Project layout

```
.ai-policy.yml              governance manifest (Part 1)
config/
  permissions.yml            agent permission scopes (Part 3)
  usage-limits.yml           token/usage limits, for you to fill in (Part 4)
docs/
  deployment-*.md            the two deployment options to compare (Part 2)
  usage-report.json          mock usage data (Part 4)
  rules-conflict/            two contradictory rule files (Part 6)
ai-config/
  skills/                    written-down procedures for recurring tasks (Part 5)
backend/
  src/
    app.js, server.js, store.js
    routes/                  one file per resource
    services/payCalculator.js   the legacy module (Part 8)
  test/
frontend/
  src/
    App.jsx, api.js
    components/
CLAUDE.md                    project-level instructions for your AI assistant
EXERCISES.md                 the nine exercises, one per course part
```

## Using this with your own GitHub account

This project is handed to you as a plain folder with git already
initialized locally, not yet pushed anywhere. To put it on GitHub:

```bash
cd crew-app
# create an empty repo on github.com first (no README/.gitignore there), then:
git remote add origin <your-new-repo-url>
git branch -M main
git push -u origin main
git push origin exercise/review-diff
```

From there, each student forks or clones it, and works through
`EXERCISES.md` one branch at a time.
