# Option B: Managed platform (e.g. AWS Bedrock)

All AI assistant traffic for this project routes through infrastructure the
company already controls and audits.

- Setup time: platform and security teams configure it once, centrally.
- Usage shows up: in the same billing and monitoring tools the company
  already uses for everything else.
- When an engineer leaves the team: their AI access ends the moment their
  company account is deactivated, automatically.
- Audit trail for "who asked the AI to touch what": tied to company
  identity and logging, the same as any other internal tool.
- Data residency / compliance controls: chosen deliberately by the company,
  applied to every request.
