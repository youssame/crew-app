# Exercises

One repo, nine branches. For each part of the course, create a branch
named as shown, do the task with Claude Code, commit, and (if you're set
up with a remote) open a pull request so the group can look at real
diffs together.

```
git checkout -b part1-governance-yourname
```

---

### Part 1 -- Governance manifest

Branch: `part1-governance-<yourname>`

Open `.ai-policy.yml`. It's missing a guard. Find the one file in this
project where a quiet, confidently-wrong AI edit would cost real money if
nobody had to review it first, and add the guard that's missing.

---

### Part 2 -- Deploying through a managed platform

Branch: `part2-deployment-<yourname>`

Read `docs/deployment-personal-key.md` and `docs/deployment-managed-platform.md`.
Write `docs/DEPLOYMENT-DECISION.md`: which option would you pick for a
project like this one, and why. Three sentences is enough.

---

### Part 3 -- Permissions

Branch: `part3-permissions-<yourname>`

Open `config/permissions.yml`. All three roles currently have every
capability. Scope each one down to the smallest set that actually gets
its job done.

---

### Part 4 -- Token and usage limits

Branch: `part4-limits-<yourname>`

Read `docs/usage-report.json`. Work out the rough order of magnitude of
daily token spend for this project, then fill in `config/usage-limits.yml`
with at least one cost limit and one blast-radius limit.

---

### Part 5 -- Skills

Branch: `part5-skills-<yourname>`

Read the example in `ai-config/skills/add-api-endpoint.md`. Write a second
skill file in the same folder for a different recurring task in this repo
(for example: adding a new frontend component, or adding a new field to a
shift).

---

### Part 6 -- Collaboration

Branch: `part6-collaboration-<yourname>`

Read both files in `docs/rules-conflict/`. They genuinely disagree. Write
`docs/rules-conflict/RESOLVED.md` with the one rule the whole team should
follow, and a sentence on how you'd propose it.

---

### Part 7 -- Understanding the system

Branch: `part7-explore-<yourname>`

Without changing any code, ask your AI assistant to explore `backend/src/`
and explain how a request to create a shift flows from the API down to
where it's stored. Write what it tells you into `docs/architecture.md`,
in your own words, after checking it against the actual code.

---

### Part 8 -- Legacy and existing codebases

Branch: `part8-legacy-<yourname>`

`backend/src/services/payCalculator.js` is this project's legacy module:
real business rules, thin tests (see `backend/test/payCalculator.test.js`).
Add a new rule -- a holiday pay multiplier of 2x, for dates listed in a
new `HOLIDAYS` array you add to the file. Before you let the AI change the
calculation, write a characterization test that pins down today's
behavior for a weekend + overtime shift. Only then add the new rule.

---

### Part 9 -- Review as a team practice

Branch: `exercise/review-diff` (already created for you, don't merge it)

```
git fetch
git diff main exercise/review-diff -- backend/src/services/payCalculator.js
```

One line in that diff hides a bug. Find it, and write down what question
to the AI, asked before merging, would have caught it.
