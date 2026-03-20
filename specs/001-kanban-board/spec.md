# Feature Specification: Project Kanban Board

**Feature Branch**: `001-kanban-board`  
**Created**: 2026-03-20  
**Status**: Draft  
**Input**: User description: "Kanban board with Todo / In Progress / Done columns spread evenly; editable project title and project end-goal date; create items in Todo with name, description, start date, days to complete; Start moves to In Progress, Completed moves to Done; colours for overdue vs within scope."

## Clarifications

### Session 2026-03-20

- Q: Should board state survive refresh and browser restart on the same device? → A: **B** — Persist project header and all tasks in **browser storage** (same origin/profile), no server.

## User Scenarios *(mandatory)*

### User Story 1 - Three-column board and project header (Priority: P1)

As an organizer, I see a board with three columns—**Todo**, **In Progress**, and **Done**—laid out so each column uses roughly equal horizontal space across the page. At the top I can set the **project title** (free text) and a **project end goal date** (a single calendar date for the overall initiative).

**Why this priority**: Without the column structure and header, no work can be captured or understood in context.

**Manual acceptance**: On desktop and narrowed browser widths, three columns remain visible and evenly distributed (wrapping or stacking is acceptable if the layout stays balanced and readable). Changing the title and goal date updates what is shown immediately. After a full page reload, the same title, goal date, and tasks reappear (when browser storage is available).

**Acceptance Scenarios**:

1. **Given** a fresh board, **When** I view the page, **Then** I see three labeled columns and a header area with title and goal date controls.
2. **Given** the header, **When** I change the title and pick a goal date, **Then** both values display my choices without losing the column layout.

---

### User Story 2 - Create and view tasks in Todo (Priority: P2)

As a user, I can **create a new task** that appears in **Todo**. Each task stores a **name**, **description**, **start date** (calendar date), and **number of calendar days to complete** (positive whole number). The card shows these details in a readable way.

**Why this priority**: Tasks are the unit of work; creation is the entry point for everything else.

**Manual acceptance**: Create several tasks with different dates and durations; each appears only under Todo with fields visible. Try viewport resize—cards remain readable.

**Acceptance Scenarios**:

1. **Given** I am on the board, **When** I submit a new task with all required fields, **Then** a new card appears in Todo with the supplied information.
2. **Given** I try to create a task without a name or with invalid day count, **When** I submit, **Then** the app blocks submission and tells me what to fix (brief, plain language).

---

### User Story 3 - Move tasks and show schedule health (Priority: P3)

As a user, I can move work through the flow: on a **Todo** card I use **Start** (or equivalent) to move it to **In Progress**; on an **In Progress** card I use **Completed** to move it to **Done**. Each non-completed card is **visually distinguished** when it is **overdue** versus **still within scope** based on its **due date** (derived from start date plus the given number of calendar days). **Done** cards use a neutral or “complete” look rather than overdue stress styling.

**Why this priority**: Status flow and schedule visibility are the core value of the board after tasks exist.

**Manual acceptance**: Move one task through Todo → In Progress → Done. Set another task with a due date in the past while still in Todo or In Progress and confirm it looks “overdue”; mark it Done and confirm styling calms. Compare to a future-due task.

**Acceptance Scenarios**:

1. **Given** a card in Todo, **When** I choose **Start**, **Then** it appears only under In Progress and no longer under Todo.
2. **Given** a card in In Progress, **When** I choose **Completed**, **Then** it appears only under Done.
3. **Given** today is after the derived due date and the card is not in Done, **When** I view the board, **Then** the card uses the overdue styling.
4. **Given** today is on or before the due date and the card is not in Done, **When** I view the board, **Then** the card uses the within-scope styling.

---

### Edge Cases

- **Duration**: Days-to-complete must be at least 1; if the user enters zero or negative values, treat as invalid input.
- **Due date rule**: Due date is the calendar date that is **N calendar days after** the start date (same-day start with N=1 means due that same calendar day—document in planning if team prefers end-of-day interpretation).
- **Completed work**: Once in **Done**, overdue highlighting MUST NOT imply the card still needs action; optional subtle “completed late” cue is allowed but not required.
- **Project goal date vs task due**: If the project goal date is before a task’s due date, the task still follows its own due rule; the header date is informational unless extended later.
- **Empty board**: Columns and header remain usable with no cards.
- **Long text**: Very long titles or descriptions remain readable without breaking the column layout (truncate with expand or wrap—implementation detail left to plan).
- **Browser storage**: If persistence APIs are blocked or fail, the app MUST remain usable for the current session; data MAY be lost on refresh in that degraded mode only (no crash).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST display three columns labeled **Todo**, **In Progress**, and **Done**, sharing horizontal space evenly on typical desktop layouts and adapting on smaller widths without losing labels or actions.
- **FR-002**: The system MUST let the user set and edit a **project title** shown at the top of the board.
- **FR-003**: The system MUST let the user set a **project end goal date** as a calendar date and display it in the header.
- **FR-004**: The system MUST let the user create a task in **Todo** with **name** (required, non-empty), **description** (text field required on the form; blank line allowed), **start date**, and **number of calendar days to complete** (integer ≥ 1).
- **FR-005**: Each task card in **Todo** MUST offer a control to **start** the task, which moves the card to **In Progress** only.
- **FR-006**: Each task card in **In Progress** MUST offer a control to **complete** the task, which moves the card to **Done** only.
- **FR-007**: The system MUST derive a **due date** from start date and day count and MUST apply **distinct visual treatment** for tasks that are **overdue** (current calendar date after due date) when status is **Todo** or **In Progress**.
- **FR-008**: Tasks in **Done** MUST NOT use the same overdue urgency styling as active columns; they MUST read as finished work.
- **FR-009**: The system MUST reject invalid create input (missing name, non-numeric or out-of-range day count) with clear feedback before creating a card.
- **FR-010**: The system MUST **persist** the project title, project end goal date, and all tasks (including status) in **browser-local storage** for the same site origin and browser profile so that a **full page reload** or **browser restart** restores the board. No server or account is required.

### Out of scope (MVP)

- Editing task fields or deleting tasks after creation.
- Multi-user collaboration, sharing links, or cloud sync.
- Drag-and-drop between columns (button moves only unless constitution amended later).
- Notifications, email, or calendar integration.

### Key Entities

- **Project header**: Display title (text); end goal date (calendar date). Shown once at top of board.
- **Task (card)**: Name; description (text, may be empty); start date; days to complete (integer ≥ 1); status ∈ {Todo, In Progress, Done}; derived due date (computed, not user-editable in MVP); stable **identity** within the board (implementation assigns id—plan detail).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A new user can create a task and move it from Todo to Done in **under two minutes** without instructions.
- **SC-002**: On a **phone-width** and **desktop** viewport, all three columns and at least one card per column remain **readable and tappable/clickable** without horizontal clipping of column titles.
- **SC-003**: **100%** of simulated overdue tasks (date set in the past, not Done) are visually distinguishable from on-scope tasks in blind review by a second person.
- **SC-004**: **95%** of trial users correctly identify which column a card belongs to after using Start and Completed once each.
- **SC-005**: After reload, **100%** of seeded board content (header + at least three tasks across columns) is still present when browser storage is allowed; reviewers confirm in a normal (non-private) profile.

## Assumptions

- **Single user, single board** per browser profile; no multi-user sync or accounts in MVP.
- **Persistence** uses browser storage (see FR-010); clearing site data or unsupported storage yields session-only behavior per Edge Cases.
- **Calendar** uses the user’s local date for “today” comparisons.
- **No drag-and-drop** in MVP; button-based moves satisfy the spec.
