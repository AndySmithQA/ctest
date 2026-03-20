# Data Model: Project Kanban Board

**Spec**: [spec.md](./spec.md) | **Date**: 2026-03-20

## Enumerations

### TaskStatus

| Value | Description |
|-------|-------------|
| `todo` | Task in Todo column |
| `in_progress` | Task in In Progress column |
| `done` | Task in Done column |

*(Internal JSON uses snake_case; UI labels remain “Todo”, “In Progress”, “Done”.)*

## Entities

### Board (persisted root)

| Field | Type | Rules |
|-------|------|--------|
| `version` | integer | Schema version; start at `1` |
| `projectTitle` | string | Non-empty after first user edit; default e.g. `"My project"` |
| `projectGoalDate` | string (ISO `YYYY-MM-DD`) | Required for persistence; UI uses `<input type="date">` |
| `tasks` | array of Task | May be empty |

### Task

| Field | Type | Rules |
|-------|------|--------|
| `id` | string (UUID) | Set on create; stable for storage |
| `name` | string | Required; trim; non-empty on submit |
| `description` | string | Allowed empty |
| `startDate` | string (`YYYY-MM-DD`) | Required |
| `daysToComplete` | integer | ≥ 1 |
| `status` | TaskStatus | Default `todo` on create |

### Derived (not stored)

| Field | How computed |
|-------|----------------|
| `dueDate` | `calendarDatePlusDays(startDate, daysToComplete - 1)` per [research.md](./research.md) |
| `isOverdue` | `status !== done` and `calendarToday > dueDate` (local calendar compare) |

## Validation (create task)

- **name**: missing or whitespace-only → block with message  
- **daysToComplete**: NaN, &lt; 1, or non-integer → block with message  
- **startDate**: required; invalid date → block  
- **description**: no extra constraint  

## State transitions

```text
todo --[Start]--> in_progress --[Completed]--> done
```

No reverse transitions in MVP (per spec out of scope).

## Storage serialization

- One JSON object per [contracts/board-state.schema.json](./contracts/board-state.schema.json)  
- Pretty-print optional; minified acceptable
