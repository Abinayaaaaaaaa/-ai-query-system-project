import random
from datetime import datetime, timedelta
import pandas as pd

random.seed(42)

# ---------- Reference data ----------
agents = [
    ("A001", "Riya Sharma"), ("A002", "Karthik Rao"), ("A003", "Megha Iyer"),
    ("A004", "Sanjay Verma"), ("A005", "Divya Nair"), ("A006", "Arjun Mehta"),
]

categories = [
    "Billing Issue", "Login/Account Access", "Bot Misunderstanding",
    "Order Status", "Refund Request", "Technical Bug", "Feature Request",
    "General Inquiry", "Escalation - Unresolved by Bot",
]

priorities = ["Low", "Medium", "High", "Critical"]
priority_weights = [0.35, 0.40, 0.20, 0.05]

channels = ["Chatbot", "Email", "Live Chat", "Phone", "Social Media"]
channel_weights = [0.45, 0.20, 0.20, 0.10, 0.05]

statuses = ["Resolved", "Closed", "In Progress", "Escalated", "Reopened"]

resolution_types = [
    "Resolved by Bot", "Resolved by Agent (After Bot Handoff)",
    "Resolved by Agent (Direct)", "Pending Customer Response", "Unresolved",
]

customer_segments = ["New Customer", "Returning Customer", "Premium/VIP"]
seg_weights = [0.30, 0.55, 0.15]

sla_hours_by_priority = {"Low": 48, "Medium": 24, "High": 8, "Critical": 4}

first_names_pool = None  # not needed, using Faker

from faker import Faker
fake = Faker()
Faker.seed(42)

N = 850
start_date = datetime(2025, 1, 1)
end_date = datetime(2025, 12, 31)

rows = []
for i in range(1, N + 1):
    query_id = f"QRY-{1000 + i}"
    created = start_date + timedelta(
        days=random.randint(0, (end_date - start_date).days),
        hours=random.randint(8, 20),
        minutes=random.randint(0, 59),
    )

    category = random.choice(categories)
    priority = random.choices(priorities, weights=priority_weights)[0]
    channel = random.choices(channels, weights=channel_weights)[0]
    segment = random.choices(customer_segments, weights=seg_weights)[0]
    agent_id, agent_name = random.choice(agents)

    # Bot handles first; some escalate
    bot_attempted = channel in ("Chatbot", "Live Chat") or random.random() < 0.3
    escalated = False
    if bot_attempted:
        # higher priority / certain categories escalate more
        escalate_prob = 0.25
        if priority in ("High", "Critical"):
            escalate_prob += 0.30
        if category in ("Escalation - Unresolved by Bot", "Refund Request", "Technical Bug"):
            escalate_prob += 0.20
        escalated = random.random() < min(escalate_prob, 0.85)

    # Resolution time (hours) - influenced by priority & escalation
    base_time = {"Low": 20, "Medium": 10, "High": 4, "Critical": 1.5}[priority]
    noise = random.uniform(0.4, 2.2)
    resolution_hours = round(base_time * noise + (3 if escalated else 0), 2)

    sla_target = sla_hours_by_priority[priority]
    sla_met = resolution_hours <= sla_target

    status = random.choices(
        statuses, weights=[0.55, 0.20, 0.10, 0.10, 0.05]
    )[0]

    if status in ("Resolved", "Closed"):
        if escalated:
            resolution_type = "Resolved by Agent (After Bot Handoff)"
        elif not bot_attempted:
            resolution_type = "Resolved by Agent (Direct)"
        else:
            resolution_type = "Resolved by Bot"
        resolved = created + timedelta(hours=resolution_hours)
    elif status == "Escalated":
        resolution_type = "Pending Customer Response"
        resolved = None
        resolution_hours = None
        sla_met = False
    else:
        resolution_type = random.choice(["Pending Customer Response", "Unresolved"])
        resolved = None
        resolution_hours = None
        sla_met = False

    csat = None
    if status in ("Resolved", "Closed"):
        # CSAT skewed higher for bot-only resolutions that are fast, lower for escalations w/ long times
        base_csat = 4.2 if not escalated else 3.6
        if resolution_hours and resolution_hours > sla_target:
            base_csat -= 0.6
        csat = max(1, min(5, round(random.gauss(base_csat, 0.7))))

    rows.append({
        "Query_ID": query_id,
        "Created_Date": created.strftime("%Y-%m-%d"),
        "Created_Time": created.strftime("%H:%M"),
        "Customer_Segment": segment,
        "Channel": channel,
        "Category": category,
        "Priority": priority,
        "Bot_Attempted": "Yes" if bot_attempted else "No",
        "Escalated_To_Agent": "Yes" if escalated else "No",
        "Assigned_Agent_ID": agent_id if (escalated or not bot_attempted) else "N/A",
        "Assigned_Agent_Name": agent_name if (escalated or not bot_attempted) else "N/A",
        "Status": status,
        "Resolution_Type": resolution_type,
        "Resolution_Time_Hours": resolution_hours,
        "SLA_Target_Hours": sla_target,
        "SLA_Met": "Yes" if sla_met else "No",
        "CSAT_Score": csat,
        "Resolved_Date": resolved.strftime("%Y-%m-%d") if resolved else "",
    })

df = pd.DataFrame(rows)
df.to_csv("/home/claude/ai-query-management-system/data/query_tracking_raw.csv", index=False)
print(df.shape)
print(df.head(10).to_string())
print("\nStatus distribution:")
print(df["Status"].value_counts())
print("\nEscalation rate:", (df["Escalated_To_Agent"] == "Yes").mean())
