# Implementation Plan: Project Kanban Board

**Branch**: `001-kanban-board` | **Date**: 2026-03-20 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `specs/001-kanban-board/spec.md`

## Summary

Deliver a **single-page React (Vite) kanban**: three equal-width columns (**Todo**, **In Progress**, **Done**), editable **project title** and **project end goal date**, **create tasks** in Todo (name, description, start date, days ≥ 1), **Start** / **Completed** buttons for column moves, **overdue vs on-scope** styling for active tasks, and **localStorage persistence** (FR-010) with graceful degradation when storage fails. **No new npm dependencies**—use native `Date`, `localStorage`, CSS Grid/Flex, and semantic HTML.

## Technical Context

**Language/Version**: JavaScript (ES modules), React 19.x, Vite 8.x (per `package.json`)  
**Primary Dependencies**: Existing `react`, `react-dom`, `@vitejs/plugin-react` only—**no additional runtime packages**  
**Storage**: Browser `localStorage` (single JSON blob per app version key); no server  
**Testing**: None — per constitution (manual + lint + build only)  
**Target Platform**: Evergreen desktop and mobile browsers (Chrome, Firefox, Safari, Edge)  
**Project Type**: SPA (frontend only)  
**Performance Goals**: Instant interaction for ≤500 tasks (typical single-user board); no jank on input; layout recalculation negligible  
**Constraints**: Must pass `npm run lint` and `npm run build`; responsive from phone to desktop; accessible focus/labels on form controls and buttons  
**Scale/Scope**: One board per browser profile; MVP excludes edit/delete task, DnD, sync  

## Constitution Check

*GATE: Pre-design — passed. Post-design — re-checked below.*

Per `.specify/memory/constitution.md` (**ctest**):

| Gate | Status |
|------|--------|
| Spec-first | Pass — work tracked in `specs/001-kanban-board/` |
| Quality & minimal deps | Pass — **zero new dependencies**; native APIs only |
| Simple UX & responsive | Pass — CSS Grid column layout + stacked narrow fallback |
| No automated testing | Pass — no test tooling in plan |
| Build/lint | Pass — verify lint/build after implementation |
| Stack | Pass — React + Vite only |
| Story alignment | Pass — P1 layout/header, P2 create, P3 move + overdue styling |
| Clarity | Pass — flat component tree (`App` → board + columns + cards + form) |

**Post-design**: No new risks introduced; persistence and date logic documented in `research.md` and `data-model.md`.

## Project Structure

### Documentation (this feature)

```text
specs/001-kanban-board/
├── plan.md              # This file
├── research.md          # Phase 0
├── data-model.md        # Phase 1
├── quickstart.md        # Phase 1
├── contracts/
│   └── board-state.schema.json
└── tasks.md             # Phase 2 (speckit.tasks)
```

### Source Code (repository root)

```text
src/
├── App.jsx                 # Root; compose board + load/save wiring
├── components/
│   ├── BoardHeader.jsx     # Title input, goal date (date input)
│   ├── KanbanBoard.jsx     # Three columns + add-task entry
│   ├── KanbanColumn.jsx    # Column title + task list
│   ├── TaskCard.jsx        # Card UI, Start / Complete, overdue classes
│   └── NewTaskForm.jsx     # Controlled form; validation messages
├── lib/
│   ├── boardState.js       # Initial state factory, reducers / pure updates
│   ├── dates.js            # due date, isOverdue, today (local calendar)
│   └── storage.js          # load/save JSON, try/catch, versioned key
├── App.css                 # Layout, columns, card themes, responsive
└── index.css               # Base resets / tokens if needed
```

**Structure Decision**: Single-project SPA under `src/`. Logic split into small `lib/` modules (dates + storage) to keep components presentational. No `tests/` directory per constitution.

## Complexity Tracking

No constitution violations. No extra libraries or projects required.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |

## Design Decisions (concise)

1. **State container**: One `board` object in `App` (`useState` + `useEffect` debounced or immediate save on every change—keep implementation simple with synchronous save after updates).  
2. **Task identity**: `crypto.randomUUID()` when creating a task (browser built-in).  
3. **Due date**: See `research.md` — `dueDate = calendarDatePlusDays(startDate, daysToComplete - 1)` so `N=1` yields same calendar day as start (per spec edge case).  
4. **Overdue**: For status Todo or In Progress, `calendarToday > dueDate` (local date strings) → `overdue` class; Done uses `card--done` without urgency styling.  
5. **Narrow screens**: Grid becomes single column with column sections in order Todo → In Progress → Done (still “even” vertical share).  
6. **Form**: Modal or slide-over optional—inline “Add task” panel above columns is acceptable if simpler (prefer minimal chrome).
