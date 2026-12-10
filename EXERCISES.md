# Exercises

One repo, one branch per topic. For each part of the course, create a
branch named as shown, do the task with Claude Code, commit, and (if
you're set up with a remote) open a pull request so the group can look
at real diffs together. Branch names are topic-based on purpose, not
numbered -- the course's part order can change without this file going
stale.

```
git checkout -b governance-yourname
```

---

### Organization settings

Branch: `org-settings-<yourname>`

Imagine you're the organization's first AI admin, about to let the team
start using an AI assistant on this project. Write
`docs/ORG-SETTINGS-NOTES.md`: the three organization-wide settings you'd
check or enable before anyone opens an assistant on this repo (for
example: who counts as an Owner, whether network access is restricted,
which connectors or capabilities are enabled). Everything in the other
exercises below assumes someone already did this.

---

### Governance manifest

Branch: `governance-<yourname>`

Open `.ai-policy.yml`. It's missing a guard. Find the one file in this
project where a quiet, confidently-wrong AI edit would cost real money if
nobody had to review it first, and add the guard that's missing.

---

### Deploying through a managed platform

Branch: `deployment-<yourname>`

Read `docs/deployment-personal-key.md` and `docs/deployment-managed-platform.md`.
Write `docs/DEPLOYMENT-DECISION.md`: which option would you pick for a
project like this one, and why. Three sentences is enough.

---

### Permissions

Branch: `permissions-<yourname>`

Open `config/permissions.yml`. All three roles currently have every
capability. Scope each one down to the smallest set that actually gets
its job done.

---

### Token and usage limits

Branch: `limits-<yourname>`

Read `docs/usage-report.json`. Work out the rough order of magnitude of
daily token spend for this project, then fill in `config/usage-limits.yml`
with at least one cost limit and one blast-radius limit.

---

### Skills

Branch: `skills-<yourname>`

Read the example in `ai-config/skills/add-api-endpoint.md`. Write a second
skill file in the same folder for a different recurring task in this repo
(for example: adding a new frontend component, or adding a new field to a
shift).

---

### Collaboration

Branch: `collaboration-<yourname>`

Read both files in `docs/rules-conflict/`. They genuinely disagree. Write
`docs/rules-conflict/RESOLVED.md` with the one rule the whole team should
follow, and a sentence on how you'd propose it.

---

### Understanding the system

Branch: `explore-<yourname>`

Without changing any code, ask your AI assistant to explore `backend/src/`
and explain how a request to create a shift flows from the API down to
where it's stored. Write what it tells you into `docs/architecture.md`,
in your own words, after checking it against the actual code.

---

### Legacy and existing codebases

Branch: `legacy-<yourname>`

`backend/src/services/payCalculator.js` is this project's legacy module:
real business rules, thin tests (see `backend/test/payCalculator.test.js`).
Add a new rule -- a holiday pay multiplier of 2x, for dates listed in a
new `HOLIDAYS` array you add to the file. Before you let the AI change the
calculation, write a characterization test that pins down today's
behavior for a weekend + overtime shift. Only then add the new rule.

---

### Review as a team practice

Branch: `exercise/review-diff` (already created for you, don't merge it)

```
git fetch
git diff main exercise/review-diff -- backend/src/services/payCalculator.js
```

One line in that diff hides a bug. Find it, and write down what question
to the AI, asked before merging, would have caught it.
