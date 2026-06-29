# Business Requirements Document (BRD) — AI Query Management System

**Project:** AI Query Management System
**Version:** 1.0
**Prepared by:** Business Analyst

---

## 1. Project Background

Customer support teams increasingly rely on chatbots for first-line query resolution, but a sizeable share of queries still require human agent intervention. Without a structured system to track query origin, bot performance, escalation patterns, and agent workload, teams lose visibility into where the support process breaks down and cannot make informed staffing or process improvements.

This project simulates the design of a system to manage customer support queries end-to-end — from initial bot triage through agent resolution — using a JIRA-like workflow structure, supported by structured data tracking and SQL-based reporting.

## 2. Business Objectives

| ID | Objective |
|---|---|
| BO-01 | Reduce average resolution time for customer queries across all channels |
| BO-02 | Increase the proportion of queries resolved by the bot without human escalation |
| BO-03 | Improve SLA compliance, especially for High and Critical priority queries |
| BO-04 | Provide agents and managers with a clear, JIRA-style workflow for tracking ticket status |
| BO-05 | Give leadership visibility into trends, bottlenecks, and team performance through reporting |

## 3. Scope

### 3.1 In Scope
- Query intake simulation across 5 channels (Chatbot, Email, Live Chat, Phone, Social Media)
- Bot-vs-agent resolution tracking and escalation logic
- Priority classification and SLA target tracking
- JIRA-style sprint board (To Do / In Progress / Blocked / Done)
- SQL-based reporting layer (joins, aggregations, views)
- Sample dataset representing one year of query activity

### 3.2 Out of Scope
- Live integration with a real chatbot/NLP engine
- Real-time data ingestion or production database connectivity
- User authentication / role-based access control
- Mobile application interface

## 4. Stakeholders

| Stakeholder | Interest |
|---|---|
| Customer Support Agents | Day-to-day ticket management and workload visibility |
| Support Operations Manager | SLA compliance, escalation patterns, staffing decisions |
| Chatbot/Product Owner | Bot effectiveness by category, areas needing improvement |
| Senior Leadership | High-level trends, team performance, ROI of bot investment |
| Customers (end users) | Fast, accurate resolution regardless of channel used |

## 5. Functional Requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | The system must assign a unique Query ID to every incoming query | Must Have |
| FR-02 | The system must record the channel, category, and priority of each query | Must Have |
| FR-03 | The system must track whether the bot attempted resolution and the outcome | Must Have |
| FR-04 | The system must support escalation from bot to a named human agent | Must Have |
| FR-05 | The system must calculate SLA target hours based on priority and flag SLA breaches | Must Have |
| FR-06 | The system must support a board-style view of ticket status (To Do/In Progress/Blocked/Done) | Should Have |
| FR-07 | The system must support reopening a previously resolved/closed query | Should Have |
| FR-08 | The system must provide aggregate reporting by category, agent, channel, and month | Must Have |
| FR-09 | The system must capture a customer satisfaction (CSAT) score for resolved queries | Should Have |
| FR-10 | The reporting layer must expose stable views for consumption by BI tools | Could Have |

## 6. Non-Functional Requirements

| ID | Requirement |
|---|---|
| NFR-01 | The data model must be normalized (separate lookup tables for agents and categories) to avoid redundancy |
| NFR-02 | SQL queries must execute without errors against the defined schema |
| NFR-03 | The dataset must be realistic enough to demonstrate genuine patterns (e.g., higher escalation rates for Critical priority) |
| NFR-04 | All deliverables must be reproducible and version-controlled (suitable for a GitHub repository) |

## 7. Assumptions

- A single chatbot system handles first-line triage for all channels where bot attempt is logged.
- SLA targets are fixed per priority level (not customer-specific).
- One year of historical data (850 sample records) is sufficient to demonstrate meaningful trends for this case study.

## 8. Constraints

- This is a simulated/sample dataset for portfolio purposes; it does not connect to a live support system.
- SQL scripts are written and tested against SQLite for portability, but use standard ANSI SQL syntax compatible with MySQL/PostgreSQL with minor adjustments (e.g., date functions).

## 9. Success Criteria

- All functional requirements (FR-01 through FR-10) are demonstrated in the delivered dataset, SQL scripts, and dashboard mockup/board.
- SQL scripts execute with zero errors against the provided schema.
- The project is documented clearly enough that another analyst could understand the workflow without additional explanation.
