# Option A: Personal API key

Each engineer pastes their own API key into a local `.env` file to use the
AI assistant on this project.

- Setup time: a few minutes per engineer, nothing to provision centrally.
- Usage shows up: only in each person's own account, if at all.
- When an engineer leaves the team: their key still works until someone
  remembers to revoke it manually.
- Audit trail for "who asked the AI to touch what": none, beyond whatever
  the individual happens to keep.
- Data residency / compliance controls: whatever the default is for that
  individual key, not something the project controls.
