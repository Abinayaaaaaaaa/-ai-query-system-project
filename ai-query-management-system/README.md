# AI Query Management System

A Business Analyst case study simulating the design of a system that manages customer support queries handled by a chatbot and human agents — from intake and bot triage, through escalation and resolution, to SQL-based reporting on team performance.

This project was built as a portfolio piece to demonstrate core BA skills: requirements gathering, user story writing, workflow/process design, data modeling, and SQL reporting (joins, aggregations, and views) — using a JIRA-like task tracking simulation.

## Project summary

- **Designed a system** to manage user queries handled by a chatbot and a human support team
- **Created user stories and requirements** covering query intake, bot triage, escalation, SLA tracking, and reporting
- **Simulated task tracking using Excel** in a JIRA-like sprint board (To Do / In Progress / Blocked / Done)
- **Built a sample dataset** of 850 query records spanning one year of (simulated) support activity
- **Designed the end-to-end workflow** for query assignment, escalation, and resolution
- **Used SQL** — joins, aggregations, and views — to answer real reporting questions from the dataset

## Repository structure

```
ai-query-management-system/
├── README.md
├── data/
│   ├── query_tracking_raw.csv          # Raw 850-row dataset (source of truth)
│   ├── Query_Tracking_Dataset.xlsx     # Formatted workbook: sprint board, raw data, backlog summary
│   └── query_management.db             # SQLite database used to test/run the SQL scripts
├── sql/
│   ├── 00_basic_queries.sql            # SELECT / WHERE / ORDER BY warm-up queries
│   ├── 01_schema.sql                   # Table definitions (queries, agents, categories)
│   ├── 02_joins_and_aggregations.sql   # Core analysis: joins, GROUP BY, conditional aggregation
│   └── 03_views.sql                    # 4 reusable views for dashboards/BI tools
├── docs/
│   ├── AI_Query_Management_System_Case_Study.docx   # Full BRD + user stories + workflow (formatted)
│   ├── Business_Requirements_Document.md             # BRD in Markdown
│   └── User_Stories.md                               # User stories in Markdown
├── presentation/
│   └── AI_Query_Management_System.pptx  # 8-slide project walkthrough deck
├── assets/
│   └── query_resolution_workflow.svg/png  # Workflow diagram used in docs/slides
└── scripts/                              # Scripts used to generate the deliverables above
    ├── generate_data.py
    ├── build_excel.py
    ├── build_docx.js
    └── build_pptx.js
```

## What's in the dataset

`data/query_tracking_raw.csv` (and the matching `query_management.db`) contains 850 simulated support queries with the following fields:

| Field | Description |
|---|---|
| `Query_ID` | Unique ticket identifier (e.g. `QRY-1001`) |
| `Created_Date` / `Created_Time` | When the query came in |
| `Customer_Segment` | New / Returning / Premium-VIP |
| `Channel` | Chatbot, Email, Live Chat, Phone, Social Media |
| `Category` | Billing Issue, Login/Account Access, Technical Bug, etc. |
| `Priority` | Low, Medium, High, Critical |
| `Bot_Attempted` | Whether the chatbot attempted resolution |
| `Escalated_To_Agent` | Whether the query was handed off to a human agent |
| `Assigned_Agent_ID` / `Assigned_Agent_Name` | The agent who handled it (if escalated) |
| `Status` | Resolved, Closed, In Progress, Escalated, Reopened |
| `Resolution_Type` | How it was ultimately resolved |
| `Resolution_Time_Hours` | Time to resolution |
| `SLA_Target_Hours` / `SLA_Met` | SLA target for the priority level and whether it was met |
| `CSAT_Score` | Customer satisfaction score (1–5), where applicable |

The data is synthetic but designed to reflect realistic patterns — for example, Critical-priority tickets escalate to human agents at roughly double the rate of Low-priority tickets.

## How the pieces fit together

1. **`docs/`** — Start here. The BRD and user stories explain *why* the system is designed the way it is, and the case study `.docx` packages everything (objectives, scope, requirements, user stories, and the workflow diagram) into one formatted document.
2. **`assets/query_resolution_workflow.svg`** — The process diagram referenced throughout the docs and slides, showing how a query moves from submission → bot triage → (optional) escalation → resolution → (optional) reopen.
3. **`data/`** — The dataset that the requirements describe. The `.xlsx` workbook includes a **Sprint Board** tab that simulates a JIRA-style Kanban board, grouping tickets into 2-week sprints.
4. **`sql/`** — Once the data exists, these scripts answer the reporting questions a support operations manager would actually ask: Which categories escalate the most? How is each agent performing? Is the bot actually working?
5. **`presentation/`** — A short deck summarizing the whole project for a portfolio walkthrough or interview.

## Running the SQL scripts

The scripts are written in standard SQL and tested against SQLite (`data/query_management.db`), but use syntax that's portable to MySQL/PostgreSQL with minor adjustments (e.g., date formatting functions).

The shipped `query_management.db` already has the schema, data, and all 4 views loaded, so you can query it directly:

```bash
sqlite3 data/query_management.db
sqlite> SELECT * FROM vw_agent_scorecard ORDER BY avg_csat DESC;
```

To rebuild the database from scratch (e.g. after editing the schema or SQL scripts):

```bash
rm data/query_management.db
sqlite3 data/query_management.db < sql/01_schema.sql
sqlite3 data/query_management.db < sql/03_views.sql
# then re-import query_tracking_raw.csv into the agents/categories/queries tables
```

## Regenerating the deliverables

The `scripts/` folder contains the code used to generate everything in `data/`, `docs/`, and `presentation/` from scratch:

```bash
python3 scripts/generate_data.py     # Regenerates query_tracking_raw.csv
python3 scripts/build_excel.py       # Builds Query_Tracking_Dataset.xlsx
node scripts/build_docx.js           # Builds the case study Word document
node scripts/build_pptx.js           # Builds the presentation deck
```

## Skills demonstrated

- Requirements gathering & documentation (BRD, functional/non-functional requirements)
- User story writing with acceptance criteria (epics, INVEST-style stories)
- Business process / workflow design
- Data modeling (normalized schema: fact table + two lookup tables)
- SQL: joins (inner/left), GROUP BY aggregation, conditional aggregation (CASE WHEN), subqueries, views
- Translating raw data into stakeholder-ready reporting and presentation materials

---

*This is a simulated portfolio project. The dataset, agents, and organization referenced are fictional and created for demonstration purposes.*
