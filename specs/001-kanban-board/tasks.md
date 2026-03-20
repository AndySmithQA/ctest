---
description: "Task list — Project Kanban Board (001-kanban-board)"
---

# Tasks: Project Kanban Board

**Input**: `specs/001-kanban-board/` — `plan.md`, `spec.md`, `data-model.md`, `contracts/board-state.schema.json`, `research.md`, `quickstart.md`  
**Prerequisites**: plan.md, spec.md (required); data-model + contract (used below)

**Automated tests**: **Forbidden** by project constitution — no test tasks.

**Organization**: Phases follow spec priorities P1 → P2 → P3, then polish. **Manual acceptance** matches scenario text in `spec.md` per story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Different files, no dependency on incomplete tasks in the same phase
- **[USn]**: User story from `spec.md`

## Path Conventions

Single project: `src/` at repo root (see `plan.md`).

---

## Phase 1: Setup

**Purpose**: Clear boilerplate so the Kanban UI can own the app shell.

- [x] T001 Strip Vite demo markup from `src/App.jsx` and `src/App.css`; keep `src/main.jsx` importing `App` unchanged aside from any needed `strictMode` notes.

---

## Phase 2: Foundational (blocking)

**Purpose**: Shared `lib/` modules — **no user story starts until this phase completes.**

**Manual acceptance**: Import paths resolve; `dates.js` functions behave per `research.md` (N=1 due same calendar day as start).

- [x] T002 [P] Implement `src/lib/dates.js`: `todayIso()` (local `YYYY-MM-DD`), `addCalendarDays(isoDate, deltaDays)`, `computeDueDate(startDateIso, daysToComplete)` using **(daysToComplete − 1)** offset, `isActiveTaskOverdue(status, dueDateIso)` (true iff status is `todo` or `in_progress` and `todayIso > dueDateIso`).
- [x] T003 [P] Implement `src/lib/storage.js`: versioned `localStorage` key (e.g. `ctest-kanban-v1`), `loadBoard()` returning parsed board or `null`, `saveBoard(board)` with try/catch (swallow errors per spec degraded mode), shape aligned with `specs/001-kanban-board/contracts/board-state.schema.json`.
- [x] T004 Implement `src/lib/boardState.js`: `createInitialBoard()` (`version: 1`, default title e.g. `"My project"`, today or sensible default `projectGoalDate`, empty `tasks[]`); pure updaters `setProjectTitle`, `setProjectGoalDate`, `addTask` (UUID `id`, `status: 'todo'`, validation delegated to caller or minimal guard), `startTask`, `completeTask` (only valid transitions per `data-model.md`).

**Checkpoint**: Foundation ready for UI.

---

## Phase 3: User Story 1 — Board + header (P1)

**Goal**: Three labeled columns with equal width on desktop; stacked layout on small screens; editable **project title** and **goal date**; **persistence** so reload restores header + tasks when storage works (FR-010, US1 acceptance).

**Manual acceptance**: See `spec.md` User Story 1 (layout + reload).

- [x] T005 [P] [US1] Implement `src/components/BoardHeader.jsx`: controlled inputs for title and `<input type="date">` for goal date; visible labels; callbacks `onTitleChange`, `onGoalDateChange`.
- [x] T006 [P] [US1] Implement `src/components/KanbanColumn.jsx`: props `title`, `children`; semantic heading + region for cards.
- [x] T007 [US1] Implement `src/components/KanbanBoard.jsx`: render **Todo**, **In Progress**, **Done** columns using three `KanbanColumn` instances; pass empty fragments/lists for now; CSS class hooks for grid layout.
- [x] T008 [US1] Implement `src/App.jsx`: `useState` for board from `loadBoard()` || `createInitialBoard()`; compose `BoardHeader` + `KanbanBoard`; wire header fields to `boardState` setters; **`useEffect`** to `saveBoard` whenever board changes (after initial load); ensure first run does not overwrite storage with stale empty state (guard double-save on mount if needed).
- [x] T009 [US1] Implement responsive layout in `src/App.css` (and minimal `src/index.css` if needed): **3× equal columns** on wide viewports; **single column** stack (Todo → In Progress → Done) below ~768px per `plan.md`.

**Checkpoint**: Reload preserves title/goal date; columns visible P1-only demo (no tasks yet).

---

## Phase 4: User Story 2 — Create tasks (P2)

**Goal**: Add tasks into **Todo** with name, description (may be blank), start date, days ≥ 1; show validation errors (FR-004, FR-009).

**Manual acceptance**: See `spec.md` User Story 2.

- [x] T010 [US2] Implement `src/components/NewTaskForm.jsx`: fields name, description, start date, days (integer); on submit validate and call `onCreate` with payload or set inline error strings; block empty name and invalid days.
- [x] T011 [P] [US2] Implement `src/components/TaskCard.jsx` **(read-only display)**: show name, description, start date, days, **computed due date** label using `computeDueDate` from `src/lib/dates.js` (no action buttons yet).
- [x] T012 [US2] Extend `src/components/KanbanBoard.jsx`: render `NewTaskForm`; accept `tasks` and `onAddTask`; filter tasks by `status` into each column; map each to `TaskCard`.
- [x] T013 [US2] Extend `src/App.jsx`: pass `tasks` and `onAddTask` that applies `boardState.addTask` and sets state; ensure new cards appear only in Todo.

**Checkpoint**: Create multiple tasks; resize viewport; errors show for bad input.

---

## Phase 5: User Story 3 — Move + overdue styling (P3)

**Goal**: **Start** (Todo) and **Completed** (In Progress); overdue vs on-scope for active tasks; **Done** cards not urgent-colored (FR-005–FR-008).

**Manual acceptance**: See `spec.md` User Story 3.

- [x] T014 [US3] Extend `src/components/TaskCard.jsx`: show **Start** when `status === 'todo'`, **Completed** when `status === 'in_progress'`; apply `task-card--done`, `task-card--overdue`, or `task-card--ok` classes from props derived in parent via `isActiveTaskOverdue` + status; wire `onStart` / `onComplete` callbacks.
- [x] T015 [US3] Extend `src/components/KanbanBoard.jsx` + `src/App.jsx`: pass handlers that call `boardState.startTask` / `completeTask` by task `id`; verify cards move columns only as specified.

- [x] T016 [US3] Add overdue / done / ok visual rules to `src/App.css` (distinct borders or backgrounds; sufficient contrast; **Done** must not reuse overdue urgency styling per FR-008).

**Checkpoint**: Full flow Todo → In Progress → Done; overdue visibly distinct until Done.

---

## Phase 6: Polish & cross-cutting

**Purpose**: Long text, lint/build, manual quickstart.

- [x] T017 Improve card/header layout for long name/description in `src/App.css` (wrap or line-clamp per `spec.md` edge cases).
- [x] T018 Run `npm run lint` and `npm run build`; fix all issues in touched files.
- [x] T019 Manual pass: follow `specs/001-kanban-board/quickstart.md` checklist (reload, overdue, validation).

---

## Dependencies & execution order

### Phase dependencies

| Phase | Depends on |
|-------|------------|
| 1 Setup | — |
| 2 Foundational | Phase 1 |
| 3 US1 | Phase 2 |
| 4 US2 | Phase 3 |
| 5 US3 | Phase 4 |
| 6 Polish | US1–US3 |

### User story dependencies

- **US1**: After foundational; no other stories.
- **US2**: Extends US1 layout + persistence.
- **US3**: Requires tasks from US2 (or seed data) for meaningful demo.

### Parallel opportunities

- **T002** and **T003** parallel. **T005** and **T006** parallel. **T011** can start alongside **T010** once Phase 3 exists.

### Parallel example (foundational)

```text
# In parallel after Phase 1:
T002 — src/lib/dates.js
T003 — src/lib/storage.js
```

---

## Implementation strategy

### MVP first (US1 only)

1. T001 → T002–T004 → T005–T009  
2. **Validate**: header + empty columns + reload persistence (`quickstart.md` subset).

### Full feature

1. Add T010–T013 (create + cards).  
2. Add T014–T016 (workflow + styling).  
3. T017–T019 polish.

---

## Notes

- **Task count**: 19 (T001–T019). **By story**: US1 → 5 tasks (T005–T009); US2 → 4 (T010–T013); US3 → 3 (T014–T016); Setup 1; Foundational 3; Polish 3.
- **Independent manual demos**: After Phase 3, board shell + persistence; after Phase 5, full spec acceptance.
