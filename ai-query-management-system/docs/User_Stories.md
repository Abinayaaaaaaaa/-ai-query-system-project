# User Stories — AI Query Management System

**Project:** AI Query Management System
**Document type:** User Stories & Acceptance Criteria
**Prepared by:** Business Analyst (Project Owner)

---

## Epic 1: Query Intake & Routing

### US-01: Submit a query through any channel
**As a** customer
**I want to** submit a support query through chatbot, email, live chat, phone, or social media
**So that** I can get help through whichever channel is most convenient for me

**Acceptance Criteria:**
- The system logs a unique Query ID for every submitted query.
- The channel of origin is captured and stored.
- The query is timestamped with date and time of creation.

---

### US-02: Automatic bot triage
**As a** support operations manager
**I want** incoming queries to be automatically attempted by the chatbot first
**So that** simple, repetitive queries are resolved without human agent involvement

**Acceptance Criteria:**
- Each query record indicates whether the bot attempted resolution (Yes/No).
- If the bot resolves the query, it is marked "Resolved by Bot" with no agent assigned.
- If the bot cannot resolve the query, it is flagged for escalation.

---

### US-03: Escalation to a human agent
**As a** customer with an unresolved issue
**I want** my query to be escalated to a human agent when the bot cannot help
**So that** my issue still gets resolved without me having to repeat myself

**Acceptance Criteria:**
- Escalated queries are flagged `Escalated_To_Agent = Yes`.
- An agent is assigned automatically based on availability/category.
- The original bot interaction context is preserved (not lost on handoff).

---

## Epic 2: Query Prioritization & SLA Management

### US-04: Priority classification
**As a** support agent
**I want** every query to be automatically classified by priority (Low/Medium/High/Critical)
**So that** I can address the most urgent issues first

**Acceptance Criteria:**
- Every query has exactly one priority value.
- Each priority level maps to a defined SLA target (e.g., Critical = 4 hours).
- Critical and High priority queries are visually distinguishable on the dashboard/board.

---

### US-05: SLA tracking
**As a** team lead
**I want** to see whether each resolved query met its SLA target
**So that** I can measure team performance against service commitments

**Acceptance Criteria:**
- The system calculates `SLA_Met` (Yes/No) by comparing resolution time to the SLA target.
- SLA compliance can be aggregated by category, agent, channel, and time period.
- SLA breaches are visible in a dedicated report/view.

---

## Epic 3: Workflow & Task Tracking (JIRA-style)

### US-06: Kanban-style status board
**As a** support agent
**I want** to see my assigned queries on a board with clear status columns (To Do / In Progress / Blocked / Done)
**So that** I can manage my daily workload the same way I would manage development tickets

**Acceptance Criteria:**
- Every query maps to exactly one board status.
- The board groups queries by sprint (2-week cycles based on creation date).
- Each board card shows: Ticket ID, Priority, Category, Assignee, and Channel.

---

### US-07: Reopened ticket handling
**As a** customer whose issue was marked resolved but persists
**I want** to reopen my query
**So that** I don't have to file a brand-new ticket for the same issue

**Acceptance Criteria:**
- A query can transition from "Resolved/Closed" back to "Reopened."
- Reopened queries are tracked separately for quality reporting (reopen rate).

---

## Epic 4: Reporting & Insights

### US-08: Agent performance scorecard
**As a** support operations manager
**I want** a scorecard showing each agent's ticket volume, average resolution time, SLA compliance, and CSAT
**So that** I can run fair, data-driven performance reviews

**Acceptance Criteria:**
- The scorecard aggregates at the individual agent level.
- It includes agents with zero assigned tickets (not just active ones).
- Data refreshes from the same source table used by the operational dashboard.

---

### US-09: Bot effectiveness reporting
**As a** product owner for the chatbot
**I want** to see the bot's resolution rate by query category
**So that** I can identify which categories need bot script/training improvements

**Acceptance Criteria:**
- Reporting shows bot resolution rate as a percentage, by category.
- Categories with the lowest bot resolution rate are easy to identify (sortable/filterable).

---

### US-10: Trend reporting
**As a** senior stakeholder
**I want** to see monthly trends in query volume and escalation rate
**So that** I can spot seasonal patterns and staffing needs in advance

**Acceptance Criteria:**
- Monthly aggregation is available out of the box (via a view or pivot).
- Trends can be visualized as a line or bar chart on the dashboard.

---

## Story Mapping Summary

| Epic | Stories | Primary Stakeholder |
|---|---|---|
| Query Intake & Routing | US-01, US-02, US-03 | Customer, Ops Manager |
| Prioritization & SLA | US-04, US-05 | Agent, Team Lead |
| Workflow Tracking | US-06, US-07 | Agent, Customer |
| Reporting & Insights | US-08, US-09, US-10 | Ops Manager, Product Owner, Stakeholders |
