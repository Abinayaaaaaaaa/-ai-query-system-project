-- ============================================================
-- File: 02_joins_and_aggregations.sql
-- Project: AI Query Management System
-- Purpose: Core analysis queries using JOINs and aggregate functions
-- ============================================================

-- 1. Query volume and average resolution time by category
--    (INNER JOIN queries -> categories, GROUP BY, AVG, COUNT)
SELECT
    c.category_name,
    COUNT(q.query_id)                              AS total_queries,
    ROUND(AVG(q.resolution_time_hours), 2)         AS avg_resolution_hours,
    SUM(CASE WHEN q.sla_met = 'Yes' THEN 1 ELSE 0 END) AS sla_met_count,
    ROUND(100.0 * SUM(CASE WHEN q.sla_met = 'Yes' THEN 1 ELSE 0 END)
          / COUNT(q.query_id), 1)                  AS sla_met_pct
FROM queries q
INNER JOIN categories c ON q.category_id = c.category_id
GROUP BY c.category_name
ORDER BY total_queries DESC;


-- 2. Agent workload and performance (LEFT JOIN to include agents with zero tickets)
--    (LEFT JOIN agents -> queries, aggregate CSAT and ticket counts)
SELECT
    a.agent_id,
    a.agent_name,
    COUNT(q.query_id)                          AS tickets_handled,
    ROUND(AVG(q.resolution_time_hours), 2)     AS avg_resolution_hours,
    ROUND(AVG(q.csat_score), 2)                AS avg_csat
FROM agents a
LEFT JOIN queries q ON a.agent_id = q.agent_id
GROUP BY a.agent_id, a.agent_name
ORDER BY tickets_handled DESC;


-- 3. Bot vs. agent resolution split by priority level
--    (multi-column GROUP BY, conditional aggregation)
SELECT
    priority,
    COUNT(*)                                                          AS total_queries,
    SUM(CASE WHEN resolution_type = 'Resolved by Bot' THEN 1 ELSE 0 END)            AS resolved_by_bot,
    SUM(CASE WHEN resolution_type LIKE 'Resolved by Agent%' THEN 1 ELSE 0 END)      AS resolved_by_agent,
    SUM(CASE WHEN escalated_to_agent = 'Yes' THEN 1 ELSE 0 END)                     AS escalated_count,
    ROUND(100.0 * SUM(CASE WHEN escalated_to_agent = 'Yes' THEN 1 ELSE 0 END)
          / COUNT(*), 1)                                                           AS escalation_rate_pct
FROM queries
GROUP BY priority
ORDER BY
    CASE priority
        WHEN 'Critical' THEN 1
        WHEN 'High' THEN 2
        WHEN 'Medium' THEN 3
        WHEN 'Low' THEN 4
    END;


-- 4. Channel performance: volume, CSAT, and SLA compliance
--    (single-table aggregation with HAVING filter)
SELECT
    channel,
    COUNT(*)                                   AS total_queries,
    ROUND(AVG(csat_score), 2)                  AS avg_csat,
    ROUND(100.0 * SUM(CASE WHEN sla_met = 'Yes' THEN 1 ELSE 0 END)
          / COUNT(*), 1)                       AS sla_met_pct
FROM queries
GROUP BY channel
HAVING COUNT(*) > 10
ORDER BY avg_csat DESC;


-- 5. Top 3 categories driving escalations, with the agent most frequently assigned to each
--    (JOIN across all three tables + subquery)
SELECT
    c.category_name,
    COUNT(q.query_id) AS escalated_queries,
    (
        SELECT a.agent_name
        FROM queries q2
        JOIN agents a ON q2.agent_id = a.agent_id
        WHERE q2.category_id = c.category_id AND q2.escalated_to_agent = 'Yes'
        GROUP BY a.agent_name
        ORDER BY COUNT(*) DESC
        LIMIT 1
    ) AS most_frequent_agent
FROM queries q
JOIN categories c ON q.category_id = c.category_id
WHERE q.escalated_to_agent = 'Yes'
GROUP BY c.category_name
ORDER BY escalated_queries DESC
LIMIT 3;


-- 6. Monthly trend of query volume vs. escalation rate
--    (date functions + aggregation, useful for dashboard time series)
SELECT
    strftime('%Y-%m', created_date)                                   AS month,
    COUNT(*)                                                          AS total_queries,
    SUM(CASE WHEN escalated_to_agent = 'Yes' THEN 1 ELSE 0 END)       AS escalated_queries,
    ROUND(100.0 * SUM(CASE WHEN escalated_to_agent = 'Yes' THEN 1 ELSE 0 END)
          / COUNT(*), 1)                                              AS escalation_rate_pct
FROM queries
GROUP BY month
ORDER BY month;
