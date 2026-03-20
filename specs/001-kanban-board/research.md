# Research: Project Kanban Board

**Feature**: `001-kanban-board` | **Date**: 2026-03-20

## 1. Due date semantics (spec edge case)

**Decision**: Treat **due** as the calendar date at **start + (N − 1)** calendar days in the user’s local timezone, so **N = 1** means due on the **same calendar day** as start (matches spec: “same-day start with N=1 means due that same calendar day”).

**Rationale**: One consistent rule; avoids ambiguity between “N days after” vs “within N days”; easy to implement with `Date` + `setDate(getDate() + (N - 1))` normalized to YYYY-MM-DD.

**Alternatives considered**:  
- `start + N` days → fails N=1 same-day rule.  
- Business days → out of scope; adds complexity.

## 2. Persistence: localStorage + React

**Decision**: Single versioned key (e.g. `ctest-kanban-v1`) storing JSON matching `contracts/board-state.schema.json`. Load on mount; save after every state mutation (try/catch). If `quota` or access throws, continue in-memory only.

**Rationale**: Meets FR-010 without backend; zero dependencies; widely supported.

**Alternatives considered**:  
- `indexedDB` → unnecessary for small JSON.  
- Session-only → rejected by clarification **B**.

## 3. Responsive three-column layout

**Decision**: CSS **Grid** `grid-template-columns: repeat(3, 1fr)` ≥768px; &lt;768px **single column**, full-width stacked sections with clear headings (FR-001 “adapting on smaller widths”).

**Rationale**: Native CSS; even columns on desktop; readable mobile without horizontal scroll.

**Alternatives considered**:  
- Flex + `flex: 1` → similar; grid clearer for equal fr tracks.  
- Horizontal scroll columns → worse UX on phones (SC-002).

## 4. Overdue visual language

**Decision**: Use semantic classnames (e.g. `.task-card--overdue`, `.task-card--ok`, `.task-card--done`) with distinct border/background (WCAG-aware contrast). Done column never uses overdue urgency colors.

**Rationale**: Satisfies FR-007/FR-008 without a design system dependency.

**Alternatives considered**: Icon-only cues → weaker for SC-003 blind review.
