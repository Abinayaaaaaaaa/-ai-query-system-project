-- ============================================================
-- File: 00_basic_queries.sql
-- Project: AI Query Management System
-- Purpose: Basic data exploration queries (SELECT / WHERE / ORDER BY)
--          Useful as a starting point before moving into joins and views.
-- ============================================================

-- All critical-priority tickets that are still unresolved
SELECT query_id, created_date, channel, status
FROM queries
WHERE priority = 'Critical' AND status NOT IN ('Resolved', 'Closed')
ORDER BY created_date;

-- All tickets handled through the Chatbot channel
SELECT query_id, created_date, customer_segment, status
FROM queries
WHERE channel = 'Chatbot'
ORDER BY created_date DESC;

-- Tickets that breached their SLA target
SELECT query_id, priority, resolution_time_hours, sla_target_hours
FROM queries
WHERE sla_met = 'No'
ORDER BY priority;

-- Count of all tickets per status (simple GROUP BY, no joins)
SELECT status, COUNT(*) AS ticket_count
FROM queries
GROUP BY status
ORDER BY ticket_count DESC;
