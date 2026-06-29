const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const {
  FaRobot, FaHeadset, FaChartLine, FaDatabase, FaTasks, FaCheckCircle,
  FaExclamationTriangle, FaUserTie, FaProjectDiagram, FaClipboardList
} = require("react-icons/fa");

function renderIconSvg(IconComponent, color = "#000000", size = 256) {
  const hexColor = color.startsWith("#") ? color : `#${color}`;
  let svg = ReactDOMServer.renderToStaticMarkup(
    React.createElement(IconComponent, { color: hexColor, size: String(size) })
  );
  // sharp/librsvg doesn't reliably resolve currentColor via style attr - force explicit fill
  svg = svg.replace(/fill="currentColor"/g, `fill="${hexColor}"`).replace(/stroke="currentColor"/g, `stroke="${hexColor}"`);
  return svg;
}
async function iconToBase64Png(IconComponent, color, size = 256) {
  const svg = renderIconSvg(IconComponent, color, size);
  const pngBuffer = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + pngBuffer.toString("base64");
}

// Palette: Teal Trust
const TEAL = "028090";
const SEAFOAM = "00A896";
const MINT = "02C39A";
const NAVY_TEXT = "1B2A30";
const MUTED = "5C6B6E";
const LIGHT_BG = "F4FAF9";
const WHITE = "FFFFFF";
const CORAL_ACCENT = "D85A30";
const CARD_BG = "EAF4F2";

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE"; // 13.3 x 7.5
  pres.author = "Business Analyst Portfolio Project";
  pres.title = "AI Query Management System";

  const W = 13.33, H = 7.5;

  const icons = {
    robot: await iconToBase64Png(FaRobot, TEAL, 256),
    headset: await iconToBase64Png(FaHeadset, TEAL, 256),
    chart: await iconToBase64Png(FaChartLine, TEAL, 256),
    db: await iconToBase64Png(FaDatabase, TEAL, 256),
    tasks: await iconToBase64Png(FaTasks, TEAL, 256),
    check: await iconToBase64Png(FaCheckCircle, MINT, 256),
    warn: await iconToBase64Png(FaExclamationTriangle, CORAL_ACCENT, 256),
    user: await iconToBase64Png(FaUserTie, TEAL, 256),
    flow: await iconToBase64Png(FaProjectDiagram, TEAL, 256),
    clipboard: await iconToBase64Png(FaClipboardList, TEAL, 256),
    robotWhite: await iconToBase64Png(FaRobot, WHITE, 256),
  };

  // Helper: section label pill (no edge stripes per design rules)
  function kicker(slide, text, x = 0.6, y = 0.45) {
    slide.addText(text.toUpperCase(), {
      x, y, w: 5, h: 0.35, fontFace: "Arial", fontSize: 12, bold: true,
      color: TEAL, charSpacing: 2,
    });
  }

  // ============ SLIDE 1: TITLE ============
  let s1 = pres.addSlide();
  s1.background = { color: NAVY_TEXT };
  s1.addShape(pres.shapes.OVAL, { x: 9.8, y: -1.5, w: 6, h: 6, fill: { color: TEAL, transparency: 85 }, line: { type: "none" } });
  s1.addShape(pres.shapes.OVAL, { x: -2, y: 4.5, w: 5, h: 5, fill: { color: SEAFOAM, transparency: 88 }, line: { type: "none" } });

  s1.addImage({ data: icons.robotWhite, x: 0.7, y: 0.7, w: 0.6, h: 0.6 });
  s1.addText("BUSINESS ANALYST CASE STUDY", {
    x: 1.4, y: 0.7, w: 6, h: 0.6, fontFace: "Arial", fontSize: 14, bold: true,
    color: SEAFOAM, charSpacing: 2, valign: "middle",
  });

  s1.addText("AI Query Management System", {
    x: 0.7, y: 2.6, w: 11.5, h: 1.3, fontFace: "Arial", fontSize: 44, bold: true, color: WHITE,
  });
  s1.addText("Designing an end-to-end workflow for chatbot-assisted customer support — from intake and bot triage to agent escalation, SLA tracking, and SQL-driven reporting.", {
    x: 0.7, y: 3.85, w: 9.5, h: 1.0, fontFace: "Arial", fontSize: 16, color: "C7D6D6",
  });

  s1.addText("User Stories  •  Requirements  •  Workflow Design  •  SQL  •  Sprint Tracking", {
    x: 0.7, y: 6.6, w: 11, h: 0.4, fontFace: "Arial", fontSize: 13, color: SEAFOAM, italic: true,
  });

  // ============ SLIDE 2: PROBLEM / OBJECTIVES ============
  let s2 = pres.addSlide();
  s2.background = { color: WHITE };
  kicker(s2, "Why this project");
  s2.addText("Bots handle volume. Humans handle nuance.", {
    x: 0.6, y: 0.8, w: 11.5, h: 0.7, fontFace: "Arial", fontSize: 28, bold: true, color: NAVY_TEXT,
  });
  s2.addText("Support teams need visibility into how the two work together — and where the handoffs break down.", {
    x: 0.6, y: 1.45, w: 10.5, h: 0.5, fontFace: "Arial", fontSize: 14, color: MUTED,
  });

  const objectives = [
    ["Cut resolution time", "Reduce average time-to-resolution across every channel."],
    ["Grow bot self-service", "Increase the share of queries the bot resolves without a handoff."],
    ["Protect SLAs", "Improve compliance, especially for High and Critical tickets."],
    ["Visualize the workflow", "Give agents a JIRA-style board for daily ticket management."],
  ];
  const cardW = 2.85, gap = 0.25, startX = 0.6, cardY = 2.3, cardH = 3.6;
  objectives.forEach((o, i) => {
    const x = startX + i * (cardW + gap);
    s2.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: cardY, w: cardW, h: cardH, rectRadius: 0.08,
      fill: { color: CARD_BG }, line: { type: "none" },
      shadow: { type: "outer", color: "000000", blur: 6, offset: 2, angle: 90, opacity: 0.08 },
    });
    s2.addShape(pres.shapes.OVAL, {
      x: x + 0.25, y: cardY + 0.3, w: 0.6, h: 0.6, fill: { color: WHITE }, line: { type: "none" },
    });
    s2.addImage({ data: icons.check, x: x + 0.38, y: cardY + 0.43, w: 0.34, h: 0.34 });
    s2.addText(o[0], {
      x: x + 0.25, y: cardY + 1.05, w: cardW - 0.5, h: 0.6, fontFace: "Arial", fontSize: 16, bold: true, color: NAVY_TEXT,
    });
    s2.addText(o[1], {
      x: x + 0.25, y: cardY + 1.65, w: cardW - 0.5, h: 1.8, fontFace: "Arial", fontSize: 12.5, color: MUTED, valign: "top",
    });
  });

  // ============ SLIDE 3: WORKFLOW DIAGRAM ============
  let s3 = pres.addSlide();
  s3.background = { color: WHITE };
  kicker(s3, "Process design");
  s3.addText("Query lifecycle: bot triage to resolution", {
    x: 0.6, y: 0.8, w: 11.5, h: 0.6, fontFace: "Arial", fontSize: 26, bold: true, color: NAVY_TEXT,
  });
  s3.addImage({
    path: "/home/claude/ai-query-management-system/assets/query_resolution_workflow.png",
    x: 3.3, y: 1.55, w: 6.7, h: 5.9 * (882 / 1000), sizing: { type: "contain", w: 6.7, h: 5.9 },
  });
  s3.addText([
    { text: "1. Bot attempts every query first\n", options: { breakLine: true, bold: true, color: NAVY_TEXT } },
    { text: "Classifies category and priority on intake.\n\n", options: { breakLine: true, color: MUTED, fontSize: 12 } },
    { text: "2. Unresolved queries escalate\n", options: { breakLine: true, bold: true, color: NAVY_TEXT } },
    { text: "Routed to a human agent by category and workload.\n\n", options: { breakLine: true, color: MUTED, fontSize: 12 } },
    { text: "3. Reopen path is preserved\n", options: { breakLine: true, bold: true, color: NAVY_TEXT } },
    { text: "Customers can reopen instead of filing a new ticket.", options: { color: MUTED, fontSize: 12 } },
  ], { x: 0.5, y: 2.3, w: 2.6, h: 4.0, fontFace: "Arial", fontSize: 13, valign: "top" });

  // ============ SLIDE 4: DATA MODEL ============
  let s4 = pres.addSlide();
  s4.background = { color: WHITE };
  kicker(s4, "Data foundation");
  s4.addText("A normalized data model behind the board", {
    x: 0.6, y: 0.8, w: 11.5, h: 0.6, fontFace: "Arial", fontSize: 26, bold: true, color: NAVY_TEXT,
  });
  s4.addText("850 simulated queries across one year, structured into three related tables — built to support real joins, not just a flat spreadsheet.", {
    x: 0.6, y: 1.4, w: 10.5, h: 0.5, fontFace: "Arial", fontSize: 13.5, color: MUTED,
  });

  const tables = [
    { name: "queries", fields: ["query_id (PK)", "created_date", "channel", "category_id (FK)", "agent_id (FK)", "priority", "status", "resolution_time_hours", "sla_met", "csat_score"], color: TEAL },
    { name: "categories", fields: ["category_id (PK)", "category_name"], color: SEAFOAM },
    { name: "agents", fields: ["agent_id (PK)", "agent_name"], color: MINT },
  ];
  const tW = [4.3, 3.5, 3.5], tX = [0.6, 5.2, 9.0];
  tables.forEach((t, i) => {
    const x = tX[i], y = 2.2, w = tW[i];
    s4.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y, w, h: 0.55, rectRadius: 0.06, fill: { color: t.color }, line: { type: "none" },
    });
    s4.addText(t.name, { x, y, w, h: 0.55, fontFace: "Courier New", fontSize: 16, bold: true, color: WHITE, align: "center", valign: "middle" });
    const bodyH = 0.42 * t.fields.length + 0.3;
    s4.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: y + 0.55, w, h: bodyH, rectRadius: 0.04, fill: { color: LIGHT_BG }, line: { color: "DCE9E7", width: 1 },
    });
    s4.addText(t.fields.map((f, fi) => ({
      text: f, options: { breakLine: fi !== t.fields.length - 1, fontSize: 12, color: NAVY_TEXT, fontFace: "Courier New" }
    })), { x: x + 0.2, y: y + 0.7, w: w - 0.4, h: bodyH - 0.2, valign: "top", lineSpacing: 20 });
  });

  s4.addText("queries.category_id  →  categories.category_id", {
    x: 0.6, y: 6.5, w: 6, h: 0.35, fontFace: "Courier New", fontSize: 11.5, color: MUTED,
  });
  s4.addText("queries.agent_id  →  agents.agent_id", {
    x: 6.8, y: 6.5, w: 6, h: 0.35, fontFace: "Courier New", fontSize: 11.5, color: MUTED,
  });

  // ============ SLIDE 5: SQL CAPABILITIES ============
  let s5 = pres.addSlide();
  s5.background = { color: WHITE };
  kicker(s5, "Reporting layer");
  s5.addText("SQL built for joins, aggregation, and views", {
    x: 0.6, y: 0.8, w: 11.5, h: 0.6, fontFace: "Arial", fontSize: 26, bold: true, color: NAVY_TEXT,
  });

  s5.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.6, y: 1.6, w: 6.2, h: 5.35, rectRadius: 0.06, fill: { color: "1B2A30" }, line: { type: "none" },
  });
  s5.addText([
    { text: "-- Agent scorecard view\n", options: { breakLine: true, color: "6FCF97", fontSize: 12 } },
    { text: "CREATE VIEW vw_agent_scorecard AS\n", options: { breakLine: true, color: "E8F4F2", fontSize: 12 } },
    { text: "SELECT a.agent_id, a.agent_name,\n", options: { breakLine: true, color: "E8F4F2", fontSize: 12 } },
    { text: "  COUNT(q.query_id) AS tickets_handled,\n", options: { breakLine: true, color: "E8F4F2", fontSize: 12 } },
    { text: "  ROUND(AVG(q.resolution_time_hours),2)\n", options: { breakLine: true, color: "E8F4F2", fontSize: 12 } },
    { text: "    AS avg_resolution_hours,\n", options: { breakLine: true, color: "E8F4F2", fontSize: 12 } },
    { text: "  ROUND(AVG(q.csat_score),2) AS avg_csat\n", options: { breakLine: true, color: "E8F4F2", fontSize: 12 } },
    { text: "FROM agents a\n", options: { breakLine: true, color: "9FE8DC", fontSize: 12 } },
    { text: "LEFT JOIN queries q\n", options: { breakLine: true, color: "9FE8DC", fontSize: 12 } },
    { text: "  ON a.agent_id = q.agent_id\n", options: { breakLine: true, color: "9FE8DC", fontSize: 12 } },
    { text: "GROUP BY a.agent_id, a.agent_name;", options: { color: "9FE8DC", fontSize: 12 } },
  ], { x: 0.95, y: 1.85, w: 5.6, h: 4.95, fontFace: "Courier New", valign: "top", lineSpacing: 16 });

  const sqlFeatures = [
    ["INNER / LEFT JOIN", "Combine queries with category and agent lookup tables"],
    ["GROUP BY + aggregates", "COUNT, AVG, SUM across category, agent, channel, month"],
    ["Conditional aggregation", "CASE WHEN logic for SLA compliance and escalation rate"],
    ["Reusable views", "4 views power dashboards without repeating join logic"],
  ];
  sqlFeatures.forEach((f, i) => {
    const y = 1.6 + i * 1.35;
    s5.addImage({ data: icons.db, x: 7.1, y: y, w: 0.4, h: 0.4 });
    s5.addText(f[0], { x: 7.65, y: y - 0.05, w: 5.0, h: 0.4, fontFace: "Arial", fontSize: 15, bold: true, color: NAVY_TEXT });
    s5.addText(f[1], { x: 7.65, y: y + 0.4, w: 5.0, h: 0.6, fontFace: "Arial", fontSize: 12, color: MUTED });
  });

  // ============ SLIDE 6: SPRINT BOARD ============
  let s6 = pres.addSlide();
  s6.background = { color: WHITE };
  kicker(s6, "Workflow tracking");
  s6.addText("A JIRA-style board for daily ticket management", {
    x: 0.6, y: 0.8, w: 11.5, h: 0.6, fontFace: "Arial", fontSize: 26, bold: true, color: NAVY_TEXT,
  });
  s6.addText("Every query maps to a board column. Sprints group tickets into 2-week cycles based on creation date — the same cadence a dev team would use.", {
    x: 0.6, y: 1.4, w: 10.5, h: 0.5, fontFace: "Arial", fontSize: 13.5, color: MUTED,
  });

  const columns = [
    { name: "To Do", color: "B4B2A9", textColor: "5F5E5A", tickets: [["QRY-1009", "Medium", "Login Access"], ["QRY-1010", "Low", "Login Access"]] },
    { name: "In Progress", color: "EF9F27", textColor: "EF9F27", tickets: [["QRY-1003", "Low", "Technical Bug"]] },
    { name: "Blocked", color: "E24B4A", textColor: "E24B4A", tickets: [["QRY-1002", "Low", "Escalation"], ["QRY-1004", "Low", "Escalation"]] },
    { name: "Done", color: "1D9E75", textColor: "1D9E75", tickets: [["QRY-1001", "Low", "Refund Request"], ["QRY-1005", "Low", "Login Access"], ["QRY-1006", "Low", "Technical Bug"]] },
  ];
  const colW = 2.85, colGap = 0.22, colX0 = 0.6, colY = 2.15;
  columns.forEach((col, i) => {
    const x = colX0 + i * (colW + colGap);
    s6.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: colY, w: colW, h: 0.45, rectRadius: 0.05, fill: { color: col.color }, line: { type: "none" },
    });
    s6.addText(col.name, { x, y: colY, w: colW, h: 0.45, fontFace: "Arial", fontSize: 13, bold: true, color: WHITE, align: "center", valign: "middle" });
    let ty = colY + 0.6;
    col.tickets.forEach(t => {
      s6.addShape(pres.shapes.ROUNDED_RECTANGLE, {
        x, y: ty, w: colW, h: 0.9, rectRadius: 0.05, fill: { color: WHITE }, line: { color: "DDE3E2", width: 1 },
        shadow: { type: "outer", color: "000000", blur: 4, offset: 1, angle: 90, opacity: 0.06 },
      });
      s6.addText(t[0], { x: x + 0.15, y: ty + 0.08, w: colW - 0.3, h: 0.3, fontFace: "Arial", fontSize: 12, bold: true, color: NAVY_TEXT });
      s6.addText(t[2], { x: x + 0.15, y: ty + 0.38, w: colW - 0.3, h: 0.25, fontFace: "Arial", fontSize: 10.5, color: MUTED });
      s6.addText(t[1], { x: x + 0.15, y: ty + 0.62, w: colW - 0.3, h: 0.22, fontFace: "Arial", fontSize: 9.5, bold: true, color: col.textColor });
      ty += 1.05;
    });
  });

  // ============ SLIDE 7: KEY METRICS (CHARTS) ============
  let s7 = pres.addSlide();
  s7.background = { color: WHITE };
  kicker(s7, "Reporting output");
  s7.addText("What the data shows", {
    x: 0.6, y: 0.8, w: 11.5, h: 0.6, fontFace: "Arial", fontSize: 26, bold: true, color: NAVY_TEXT,
  });

  s7.addChart(pres.charts.PIE, [{
    name: "Resolution type",
    labels: ["Resolved by Bot", "Resolved by Agent (After Handoff)", "Resolved by Agent (Direct)", "Pending / Unresolved"],
    values: [303, 185, 156, 206],
  }], {
    x: 0.5, y: 1.55, w: 5.7, h: 4.3,
    chartColors: [TEAL, SEAFOAM, MINT, "DCE3E2"],
    showTitle: true, title: "Resolution outcome (850 queries)", titleFontSize: 13,
    showPercent: true, dataLabelColor: WHITE, dataLabelFontSize: 10,
    showLegend: false,
  });
  const legendItems = [
    ["Resolved by bot", TEAL], ["Resolved by agent (after handoff)", SEAFOAM],
    ["Resolved by agent (direct)", MINT], ["Pending / unresolved", "DCE3E2"],
  ];
  legendItems.forEach((it, i) => {
    const lx = 0.6 + (i % 2) * 2.85, ly = 5.95 + Math.floor(i / 2) * 0.32;
    s7.addShape(pres.shapes.RECTANGLE, { x: lx, y: ly + 0.04, w: 0.16, h: 0.16, fill: { color: it[1] }, line: { type: "none" } });
    s7.addText(it[0], { x: lx + 0.25, y: ly, w: 2.55, h: 0.25, fontFace: "Arial", fontSize: 10.5, color: MUTED, valign: "middle" });
  });

  s7.addChart(pres.charts.BAR, [{
    name: "Escalation rate %",
    labels: ["Critical", "High", "Medium", "Low"],
    values: [42.9, 38.7, 25.9, 23.8],
  }], {
    x: 6.6, y: 1.55, w: 6.2, h: 4.6, barDir: "col",
    chartColors: [CORAL_ACCENT],
    showTitle: true, title: "Escalation rate by priority (%)", titleFontSize: 13,
    chartArea: { fill: { color: WHITE } },
    catAxisLabelColor: MUTED, valAxisLabelColor: MUTED,
    valGridLine: { color: "E2E8E7", size: 0.5 }, catGridLine: { style: "none" },
    showValue: true, dataLabelPosition: "outEnd", dataLabelColor: NAVY_TEXT, dataLabelFontSize: 11,
    showLegend: false,
  });

  s7.addText("Critical-priority tickets escalate nearly twice as often as Low-priority ones — exactly the pattern an SLA dashboard should surface.", {
    x: 6.6, y: 6.6, w: 6.2, h: 0.6, fontFace: "Arial", fontSize: 12, italic: true, color: MUTED, valign: "top",
  });

  // ============ SLIDE 8: CLOSING / SKILLS ============
  let s8 = pres.addSlide();
  s8.background = { color: NAVY_TEXT };
  s8.addShape(pres.shapes.OVAL, { x: -2, y: -2, w: 6, h: 6, fill: { color: TEAL, transparency: 87 }, line: { type: "none" } });

  s8.addText("Skills demonstrated", {
    x: 0.7, y: 0.65, w: 8, h: 0.6, fontFace: "Arial", fontSize: 28, bold: true, color: WHITE,
  });

  const skills = [
    ["User stories & requirements", "10 user stories across 4 epics, BRD with functional and non-functional requirements"],
    ["Process & workflow design", "End-to-end query lifecycle map, including escalation and reopen paths"],
    ["Data modeling", "Normalized 3-table schema simulating a JIRA-like tracking system"],
    ["SQL reporting", "Joins, GROUP BY aggregation, conditional logic, and 4 reusable views"],
  ];
  skills.forEach((sk, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 0.7 + col * 6.1, y = 1.7 + row * 2.4;
    s8.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y, w: 5.7, h: 2.05, rectRadius: 0.08, fill: { color: "24373E" }, line: { type: "none" },
    });
    s8.addText(sk[0], { x: x + 0.3, y: y + 0.22, w: 5.1, h: 0.5, fontFace: "Arial", fontSize: 16, bold: true, color: SEAFOAM });
    s8.addText(sk[1], { x: x + 0.3, y: y + 0.75, w: 5.1, h: 1.2, fontFace: "Arial", fontSize: 12.5, color: "C7D6D6", valign: "top" });
  });

  s8.addText("Full dataset, SQL scripts, dashboard, and documentation available in the project repository.", {
    x: 0.7, y: 6.85, w: 11.5, h: 0.4, fontFace: "Arial", fontSize: 12, italic: true, color: "8FA5A8",
  });

  await pres.writeFile({ fileName: "/home/claude/ai-query-management-system/presentation/AI_Query_Management_System.pptx" });
  console.log("done");
})();
