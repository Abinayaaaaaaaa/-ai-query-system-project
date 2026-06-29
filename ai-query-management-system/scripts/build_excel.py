import pandas as pd
from openpyxl import load_workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.table import Table, TableStyleInfo

SRC = "/home/claude/ai-query-management-system/data/query_tracking_raw.csv"
OUT = "/home/claude/ai-query-management-system/data/Query_Tracking_Dataset.xlsx"

df = pd.read_csv(SRC)

# ---------- Sheet 2: Sprint Board (JIRA-style simulation) ----------
# Map our statuses onto a Kanban-style board with sprint numbers
status_map = {
    "Resolved": "Done",
    "Closed": "Done",
    "In Progress": "In Progress",
    "Escalated": "Blocked",
    "Reopened": "To Do",
}
df["Board_Status"] = df["Status"].map(status_map)
df["Sprint"] = pd.to_datetime(df["Created_Date"]).dt.isocalendar().week.apply(lambda w: f"Sprint {((w - 1) // 2) + 1}")

board_cols = [
    "Query_ID", "Sprint", "Board_Status", "Priority", "Category",
    "Assigned_Agent_Name", "Channel", "Created_Date", "Status",
]
board_df = df[board_cols].rename(columns={"Query_ID": "Ticket_ID", "Assigned_Agent_Name": "Assignee"})
board_df["Assignee"] = board_df["Assignee"].replace("N/A", "Unassigned (Bot)")

# ---------- Sheet 3: Backlog summary by category/priority ----------
summary_df = (
    df.groupby(["Category", "Priority"])
    .agg(Total_Queries=("Query_ID", "count"))
    .reset_index()
    .sort_values(["Category", "Priority"])
)

# ---------- Write workbook ----------
with pd.ExcelWriter(OUT, engine="openpyxl") as writer:
    df.to_excel(writer, sheet_name="Raw_Query_Data", index=False)
    board_df.to_excel(writer, sheet_name="Sprint_Board", index=False)
    summary_df.to_excel(writer, sheet_name="Backlog_Summary", index=False)

wb = load_workbook(OUT)

# ---------- Styling helpers ----------
HEADER_FILL = PatternFill("solid", fgColor="1E2761")
HEADER_FONT = Font(name="Arial", bold=True, color="FFFFFF", size=11)
BODY_FONT = Font(name="Arial", size=10)
THIN = Side(style="thin", color="D9D9D9")
BORDER = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)

STATUS_COLORS = {
    "Done": "C6EFCE", "In Progress": "FFEB9C", "Blocked": "FFC7CE", "To Do": "D9D9D9",
}
PRIORITY_COLORS = {
    "Critical": "FFC7CE", "High": "FFD9B3", "Medium": "FFEB9C", "Low": "C6EFCE",
}

def style_sheet(ws, color_cols=None):
    max_col = ws.max_column
    max_row = ws.max_row
    for cell in ws[1]:
        cell.font = HEADER_FONT
        cell.fill = HEADER_FILL
        cell.alignment = Alignment(horizontal="center", vertical="center")
        cell.border = BORDER
    for row in ws.iter_rows(min_row=2, max_row=max_row, max_col=max_col):
        for cell in row:
            cell.font = BODY_FONT
            cell.border = BORDER
            cell.alignment = Alignment(horizontal="left", vertical="center")
    # autosize columns
    for col_idx in range(1, max_col + 1):
        letter = get_column_letter(col_idx)
        header_val = ws.cell(row=1, column=col_idx).value
        max_len = len(str(header_val)) if header_val else 10
        for r in range(2, max_row + 1):
            v = ws.cell(row=r, column=col_idx).value
            if v is not None:
                max_len = max(max_len, len(str(v)))
        ws.column_dimensions[letter].width = min(max_len + 3, 32)
    ws.freeze_panes = "A2"
    ws.row_dimensions[1].height = 22

    if color_cols:
        headers = [c.value for c in ws[1]]
        for col_name, color_map in color_cols.items():
            if col_name not in headers:
                continue
            col_idx = headers.index(col_name) + 1
            for r in range(2, max_row + 1):
                cell = ws.cell(row=r, column=col_idx)
                fill_color = color_map.get(cell.value)
                if fill_color:
                    cell.fill = PatternFill("solid", fgColor=fill_color)

# Sheet 1: Raw data
ws1 = wb["Raw_Query_Data"]
style_sheet(ws1, color_cols={"Priority": PRIORITY_COLORS})
tab1 = Table(displayName="RawQueryData", ref=f"A1:{get_column_letter(ws1.max_column)}{ws1.max_row}")
tab1.tableStyleInfo = TableStyleInfo(name="TableStyleMedium2", showRowStripes=True)
ws1.add_table(tab1)

# Sheet 2: Sprint board
ws2 = wb["Sprint_Board"]
style_sheet(ws2, color_cols={"Board_Status": STATUS_COLORS, "Priority": PRIORITY_COLORS})
tab2 = Table(displayName="SprintBoard", ref=f"A1:{get_column_letter(ws2.max_column)}{ws2.max_row}")
tab2.tableStyleInfo = TableStyleInfo(name="TableStyleMedium2", showRowStripes=True)
ws2.add_table(tab2)

# Sheet 3: Backlog summary
ws3 = wb["Backlog_Summary"]
style_sheet(ws3, color_cols={"Priority": PRIORITY_COLORS})
tab3 = Table(displayName="BacklogSummary", ref=f"A1:{get_column_letter(ws3.max_column)}{ws3.max_row}")
tab3.tableStyleInfo = TableStyleInfo(name="TableStyleMedium2", showRowStripes=True)
ws3.add_table(tab3)

# Reorder sheets: board first (most JIRA-like), then raw, then summary
wb._sheets = [wb["Sprint_Board"], wb["Raw_Query_Data"], wb["Backlog_Summary"]]

wb.save(OUT)
print("Saved:", OUT)
print("Sheets:", wb.sheetnames)
