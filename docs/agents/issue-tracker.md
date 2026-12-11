# Local Markdown issue tracker

Keep the StudySprint PRD at `docs/PRD.md` and other project documentation under `docs/`.

- When `to-spec` publishes the spec, save it at `docs/PRD.md`.
- When `to-tickets` publishes the approved breakdown, create one file per ticket at `tickets/<NN>-<slug>.md`. Number tickets from `01` in dependency order.
- Each ticket links to the PRD and specifies its end-to-end behavior, testable acceptance criteria, and blocking ticket IDs. Use `Blocked by: None` for a ticket with no prerequisites.
- Fetch a ticket by its path or number. Start it only once every blocking ticket is complete. Append ticket discussion under `## Comments`.
- Record status in the file when needed. Use `Status: ready-for-agent` for the approved spec or tickets when a publishing skill calls for that marker.
