-- ============================================================
-- File: 03_views.sql
-- Project: AI Query Management System
-- Purpose: Reusable views that simplify downstream reporting
--          and act as a stable data contract for dashboards/BI tools
-- ============================================================

-- View 1: A flattened, human-readable version of the queries table
-- with category and agent names already joined in. This is the
-- view a BI tool (e.g. Power BI, Tableau) would connect to directly.
CREATE VIEW vw_query_details AS
SELECT
    q.query_id,
    q.created_date,
    q.customer_segment,
    q.channel,
    c.category_name,
    q.priority,
    q.bot_attempted,
    q.escalated_to_agent,
    COALESCE(a.agent_name, 'Unassigned (Bot Handled)') AS agent_name,
    q.status,
    q.resolution_type,
    q.resolution_time_hours,
    q.sla_target_hours,
    q.sla_met,
    q.csat_score,
    q.resolved_date
FROM queries q
LEFT JOIN categories c ON q.category_id = c.category_id
LEFT JOIN agents a ON q.agent_id = a.agent_id;


-- View 2: Daily operational snapshot — volume, escalations, SLA performance
-- Intended to back a "Daily Ops" chart on the dashboard.
CREATE VIEW vw_daily_summary AS
SELECT
    created_date,
    COUNT(*)                                                              AS total_queries,
    SUM(CASE WHEN escalated_to_agent = 'Yes' THEN 1 ELSE 0 END)           AS escalated_queries,
    SUM(CASE WHEN sla_met = 'Yes' THEN 1 ELSE 0 END)                      AS sla_met_queries,
    ROUND(AVG(resolution_time_hours), 2)                                  AS avg_resolution_hours,
    ROUND(AVG(csat_score), 2)                                             AS avg_csat
FROM queries
GROUP BY created_date;


-- View 3: Agent scorecard — a single source of truth for agent performance
-- reviews, combining workload, speed, and customer satisfaction.
CREATE VIEW vw_agent_scorecard AS
SELECT
    a.agent_id,
    a.agent_name,
    COUNT(q.query_id)                                  AS tickets_handled,
    ROUND(AVG(q.resolution_time_hours), 2)             AS avg_resolution_hours,
    ROUND(100.0 * SUM(CASE WHEN q.sla_met = 'Yes' THEN 1 ELSE 0 END)
          / COUNT(q.query_id), 1)                      AS sla_met_pct,
    ROUND(AVG(q.csat_score), 2)                        AS avg_csat
FROM agents a
LEFT JOIN queries q ON a.agent_id = q.agent_id
GROUP BY a.agent_id, a.agent_name;


-- View 4: Bot effectiveness view — used to track how well the chatbot
-- is performing on its own, independent of human agent intervention.
CREATE VIEW vw_bot_effectiveness AS
SELECT
    c.category_name,
    COUNT(*)                                                                       AS total_bot_attempts,
    SUM(CASE WHEN q.resolution_type = 'Resolved by Bot' THEN 1 ELSE 0 END)         AS resolved_by_bot,
    SUM(CASE WHEN q.escalated_to_agent = 'Yes' THEN 1 ELSE 0 END)                  AS escalated_after_bot,
    ROUND(100.0 * SUM(CASE WHEN q.resolution_type = 'Resolved by Bot' THEN 1 ELSE 0 END)
          / COUNT(*), 1)                                                          AS bot_resolution_rate_pct
FROM queries q
JOIN categories c ON q.category_id = c.category_id
WHERE q.bot_attempted = 'Yes'
GROUP BY c.category_name
ORDER BY bot_resolution_rate_pct DESC;


-- Example usage (not executed automatically — for reference):
-- SELECT * FROM vw_query_details WHERE priority = 'Critical';
-- SELECT * FROM vw_agent_scorecard ORDER BY avg_csat DESC;
-- SELECT * FROM vw_bot_effectiveness;
