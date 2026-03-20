# Quickstart: Project Kanban Board

**Feature branch**: `001-kanban-board`

## Run locally

```bash
cd /path/to/ctest
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Manual verification (no automated tests)

Align with [spec.md](./spec.md) success criteria:

1. **Layout**: Three columns visible on desktop; on a narrow viewport, sections stack but stay readable (SC-002).
2. **Header**: Change title and goal date; reload page — values and tasks return (SC-005, FR-010).
3. **Create**: Add a task with name, optional blank description, start date, days ≥ 1; appears in Todo; invalid input shows errors (FR-004, FR-009).
4. **Flow**: Start → In Progress → Complete → Done (FR-005, FR-006).
5. **Overdue**: Set start in the past + few days so due date is before today; card in Todo/In Progress shows overdue styling; after Done, not urgent (FR-007, FR-008, SC-003).
6. **Quality**: `npm run lint` and `npm run build` succeed.

## Storage key

Implementation uses a single `localStorage` key (documented in `plan.md` / code). Clear site data to reset the board.
