-- ============================================================
-- File: 01_schema.sql
-- Project: AI Query Management System
-- Purpose: Table definitions for the query tracking database
-- ============================================================

-- Lookup table: support categories
CREATE TABLE categories (
    category_id    INTEGER PRIMARY KEY,
    category_name  TEXT NOT NULL
);

-- Lookup table: support agents
CREATE TABLE agents (
    agent_id    TEXT PRIMARY KEY,
    agent_name  TEXT NOT NULL
);

-- Fact table: individual customer queries / tickets
CREATE TABLE queries (
    query_id               TEXT PRIMARY KEY,
    created_date            DATE NOT NULL,
    created_time            TEXT,
    customer_segment        TEXT,           -- New / Returning / Premium-VIP
    channel                 TEXT,           -- Chatbot / Email / Live Chat / Phone / Social Media
    category_id             INTEGER,
    priority                TEXT,           -- Low / Medium / High / Critical
    bot_attempted           TEXT,           -- Yes / No
    escalated_to_agent      TEXT,           -- Yes / No
    agent_id                TEXT,           -- NULL if never escalated to a human agent
    status                  TEXT,           -- Resolved / Closed / In Progress / Escalated / Reopened
    resolution_type         TEXT,
    resolution_time_hours   REAL,
    sla_target_hours        INTEGER,
    sla_met                 TEXT,           -- Yes / No
    csat_score              REAL,           -- 1-5, NULL if unresolved
    resolved_date           DATE,
    FOREIGN KEY (category_id) REFERENCES categories(category_id),
    FOREIGN KEY (agent_id) REFERENCES agents(agent_id)
);

CREATE INDEX idx_queries_status   ON queries(status);
CREATE INDEX idx_queries_priority ON queries(priority);
CREATE INDEX idx_queries_category ON queries(category_id);
CREATE INDEX idx_queries_agent    ON queries(agent_id);
