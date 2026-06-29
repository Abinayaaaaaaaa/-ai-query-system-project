const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, LevelFormat, HeadingLevel, BorderStyle,
  WidthType, ShadingType, PageNumber, ImageRun, TableOfContents
} = require('docx');
const fs = require('fs');

const NAVY = "1E2761";
const ICE = "CADCFC";
const WHITE = "FFFFFF";
const GRAY = "5F5E5A";

const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };

function headerCell(text, width) {
  return new TableCell({
    borders,
    width: { size: width, type: WidthType.DXA },
    shading: { fill: NAVY, type: ShadingType.CLEAR },
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [new Paragraph({ children: [new TextRun({ text, bold: true, color: WHITE, size: 20 })] })]
  });
}
function bodyCell(text, width, opts = {}) {
  return new TableCell({
    borders,
    width: { size: width, type: WidthType.DXA },
    shading: opts.fill ? { fill: opts.fill, type: ShadingType.CLEAR } : undefined,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [new Paragraph({ children: [new TextRun({ text, size: 20, bold: !!opts.bold })] })]
  });
}

function makeTable(headers, rows, colWidths) {
  const total = colWidths.reduce((a, b) => a + b, 0);
  return new Table({
    width: { size: total, type: WidthType.DXA },
    columnWidths: colWidths,
    rows: [
      new TableRow({ children: headers.map((h, i) => headerCell(h, colWidths[i])), tableHeader: true }),
      ...rows.map((r, ri) => new TableRow({
        children: r.map((c, i) => bodyCell(c, colWidths[i], { fill: ri % 2 === 1 ? "F2F2F2" : undefined }))
      }))
    ]
  });
}

function h1(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(text)] });
}
function h2(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(text)] });
}
function p(text, opts = {}) {
  return new Paragraph({
    spacing: { after: 160 },
    children: [new TextRun({ text, italics: !!opts.italic, bold: !!opts.bold })]
  });
}
function bullet(text) {
  return new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun(text)] });
}

const numberingConfig = {
  config: [
    { reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] }
  ]
};

const imgBuffer = fs.readFileSync("/home/claude/ai-query-management-system/assets/query_resolution_workflow.png");
const imgWidth = 480;
const imgHeight = Math.round(480 * (882 / 1000));

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 22 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 32, bold: true, font: "Arial", color: NAVY },
        paragraph: { spacing: { before: 360, after: 200 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 26, bold: true, font: "Arial", color: NAVY },
        paragraph: { spacing: { before: 280, after: 160 }, outlineLevel: 1 } },
    ]
  },
  numbering: numberingConfig,
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
      }
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          alignment: AlignmentType.RIGHT,
          children: [new TextRun({ text: "AI Query Management System — Case Study", size: 16, color: GRAY })]
        })]
      })
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ children: [PageNumber.CURRENT], size: 16, color: GRAY })]
        })]
      })
    },
    children: [
      // Title page
      new Paragraph({ spacing: { before: 1200, after: 200 }, alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "AI Query Management System", bold: true, size: 56, color: NAVY })] }),
      new Paragraph({ spacing: { after: 600 }, alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "Business Analyst Case Study — Requirements, User Stories & Workflow Design", size: 26, color: GRAY })] }),
      new Paragraph({ spacing: { after: 80 }, alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "Prepared as a portfolio project demonstrating BA fundamentals:", size: 20, italics: true })] }),
      new Paragraph({ spacing: { after: 80 }, alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "requirements gathering, user story writing, workflow design, and SQL-based reporting.", size: 20, italics: true })] }),
      new Paragraph({ children: [], pageBreakBefore: true }),

      // 1. Background
      h1("1. Project Background"),
      p("Customer support teams increasingly rely on chatbots for first-line query resolution, but a meaningful share of queries still require human agent intervention. Without a structured system to track query origin, bot performance, escalation patterns, and agent workload, teams lose visibility into where the support process breaks down."),
      p("This case study simulates the design of a system to manage customer support queries end-to-end \u2014 from initial bot triage through agent resolution \u2014 using a JIRA-like workflow structure, supported by structured data tracking and SQL-based reporting."),

      // 2. Objectives
      h1("2. Business Objectives"),
      makeTable(
        ["ID", "Objective"],
        [
          ["BO-01", "Reduce average resolution time for customer queries across all channels"],
          ["BO-02", "Increase the proportion of queries resolved by the bot without human escalation"],
          ["BO-03", "Improve SLA compliance, especially for High and Critical priority queries"],
          ["BO-04", "Provide agents and managers with a clear, JIRA-style workflow for tracking ticket status"],
          ["BO-05", "Give leadership visibility into trends, bottlenecks, and team performance through reporting"],
        ],
        [1200, 8160]
      ),

      // 3. Scope
      h1("3. Scope"),
      h2("3.1 In Scope"),
      bullet("Query intake simulation across 5 channels (Chatbot, Email, Live Chat, Phone, Social Media)"),
      bullet("Bot-vs-agent resolution tracking and escalation logic"),
      bullet("Priority classification and SLA target tracking"),
      bullet("JIRA-style sprint board (To Do / In Progress / Blocked / Done)"),
      bullet("SQL-based reporting layer (joins, aggregations, views)"),
      bullet("Sample dataset representing one year of query activity"),
      new Paragraph({ text: "", spacing: { after: 120 } }),
      h2("3.2 Out of Scope"),
      bullet("Live integration with a real chatbot/NLP engine"),
      bullet("Real-time data ingestion or production database connectivity"),
      bullet("User authentication / role-based access control"),
      bullet("Mobile application interface"),

      // 4. Stakeholders
      h1("4. Stakeholders"),
      makeTable(
        ["Stakeholder", "Interest"],
        [
          ["Customer Support Agents", "Day-to-day ticket management and workload visibility"],
          ["Support Operations Manager", "SLA compliance, escalation patterns, staffing decisions"],
          ["Chatbot / Product Owner", "Bot effectiveness by category, areas needing improvement"],
          ["Senior Leadership", "High-level trends, team performance, ROI of bot investment"],
          ["Customers (end users)", "Fast, accurate resolution regardless of channel used"],
        ],
        [3360, 6000]
      ),

      // 5. Functional Requirements
      new Paragraph({ children: [], pageBreakBefore: true }),
      h1("5. Functional Requirements"),
      makeTable(
        ["ID", "Requirement", "Priority"],
        [
          ["FR-01", "Assign a unique Query ID to every incoming query", "Must Have"],
          ["FR-02", "Record the channel, category, and priority of each query", "Must Have"],
          ["FR-03", "Track whether the bot attempted resolution and the outcome", "Must Have"],
          ["FR-04", "Support escalation from bot to a named human agent", "Must Have"],
          ["FR-05", "Calculate SLA target hours by priority and flag breaches", "Must Have"],
          ["FR-06", "Support a board-style view of ticket status", "Should Have"],
          ["FR-07", "Support reopening a previously resolved/closed query", "Should Have"],
          ["FR-08", "Provide aggregate reporting by category, agent, channel, month", "Must Have"],
          ["FR-09", "Capture a CSAT score for resolved queries", "Should Have"],
          ["FR-10", "Expose stable views for consumption by BI tools", "Could Have"],
        ],
        [1100, 6500, 1760]
      ),

      // 6. Non-functional
      h1("6. Non-Functional Requirements"),
      makeTable(
        ["ID", "Requirement"],
        [
          ["NFR-01", "The data model must be normalized to avoid redundancy"],
          ["NFR-02", "SQL queries must execute without errors against the defined schema"],
          ["NFR-03", "The dataset must be realistic enough to demonstrate genuine patterns"],
          ["NFR-04", "All deliverables must be reproducible and version-controlled"],
        ],
        [1200, 8160]
      ),

      // 7. Workflow Design
      new Paragraph({ children: [], pageBreakBefore: true }),
      h1("7. Workflow Design: Query Assignment & Resolution"),
      p("The diagram below illustrates the end-to-end lifecycle of a customer query, from initial submission through bot triage, optional escalation to a human agent, and final resolution \u2014 including the path for a reopened ticket."),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new ImageRun({ data: imgBuffer, transformation: { width: imgWidth, height: imgHeight }, type: "png" })]
      }),

      // 8. User Stories
      new Paragraph({ children: [], pageBreakBefore: true }),
      h1("8. User Stories & Acceptance Criteria"),

      h2("Epic 1: Query Intake & Routing"),
      p("US-01 \u2014 Submit a query through any channel", { bold: true }),
      p("As a customer, I want to submit a support query through chatbot, email, live chat, phone, or social media, so that I can get help through whichever channel is most convenient for me."),
      bullet("The system logs a unique Query ID for every submitted query"),
      bullet("The channel of origin is captured and stored"),
      bullet("The query is timestamped with date and time of creation"),

      p("US-02 \u2014 Automatic bot triage", { bold: true }),
      p("As a support operations manager, I want incoming queries to be automatically attempted by the chatbot first, so that simple, repetitive queries are resolved without human agent involvement."),
      bullet("Each query record indicates whether the bot attempted resolution (Yes/No)"),
      bullet("If the bot resolves the query, it is marked \u201cResolved by Bot\u201d with no agent assigned"),
      bullet("If the bot cannot resolve the query, it is flagged for escalation"),

      p("US-03 \u2014 Escalation to a human agent", { bold: true }),
      p("As a customer with an unresolved issue, I want my query escalated to a human agent when the bot cannot help, so that my issue still gets resolved without repeating myself."),
      bullet("Escalated queries are flagged Escalated_To_Agent = Yes"),
      bullet("An agent is assigned automatically based on availability/category"),
      bullet("The original bot interaction context is preserved on handoff"),

      h2("Epic 2: Query Prioritization & SLA Management"),
      p("US-04 \u2014 Priority classification", { bold: true }),
      p("As a support agent, I want every query automatically classified by priority, so that I can address the most urgent issues first."),
      bullet("Every query has exactly one priority value"),
      bullet("Each priority level maps to a defined SLA target"),
      bullet("Critical and High priority queries are visually distinguishable on the board"),

      p("US-05 \u2014 SLA tracking", { bold: true }),
      p("As a team lead, I want to see whether each resolved query met its SLA target, so that I can measure team performance against service commitments."),
      bullet("The system calculates SLA_Met (Yes/No) by comparing resolution time to target"),
      bullet("SLA compliance can be aggregated by category, agent, channel, and time period"),
      bullet("SLA breaches are visible in a dedicated report/view"),

      new Paragraph({ children: [], pageBreakBefore: true }),
      h2("Epic 3: Workflow & Task Tracking (JIRA-style)"),
      p("US-06 \u2014 Kanban-style status board", { bold: true }),
      p("As a support agent, I want to see my assigned queries on a board with clear status columns, so that I can manage my daily workload the same way I would manage development tickets."),
      bullet("Every query maps to exactly one board status"),
      bullet("The board groups queries by sprint (2-week cycles based on creation date)"),
      bullet("Each board card shows: Ticket ID, Priority, Category, Assignee, and Channel"),

      p("US-07 \u2014 Reopened ticket handling", { bold: true }),
      p("As a customer whose issue persists after being marked resolved, I want to reopen my query, so that I don\u2019t have to file a brand-new ticket for the same issue."),
      bullet("A query can transition from Resolved/Closed back to Reopened"),
      bullet("Reopened queries are tracked separately for quality reporting (reopen rate)"),

      h2("Epic 4: Reporting & Insights"),
      p("US-08 \u2014 Agent performance scorecard", { bold: true }),
      p("As a support operations manager, I want a scorecard showing each agent\u2019s ticket volume, resolution time, SLA compliance, and CSAT, so that I can run fair, data-driven performance reviews."),
      bullet("The scorecard aggregates at the individual agent level"),
      bullet("It includes agents with zero assigned tickets, not just active ones"),

      p("US-09 \u2014 Bot effectiveness reporting", { bold: true }),
      p("As the chatbot product owner, I want to see the bot\u2019s resolution rate by query category, so that I can identify which categories need bot script/training improvements."),
      bullet("Reporting shows bot resolution rate as a percentage, by category"),
      bullet("Categories with the lowest bot resolution rate are easy to identify"),

      p("US-10 \u2014 Trend reporting", { bold: true }),
      p("As a senior stakeholder, I want to see monthly trends in query volume and escalation rate, so that I can spot seasonal patterns and staffing needs in advance."),
      bullet("Monthly aggregation is available out of the box via a view"),
      bullet("Trends can be visualized as a line or bar chart on the dashboard"),

      // 9. Assumptions & Constraints
      new Paragraph({ children: [], pageBreakBefore: true }),
      h1("9. Assumptions & Constraints"),
      h2("Assumptions"),
      bullet("A single chatbot system handles first-line triage for all channels where bot attempt is logged"),
      bullet("SLA targets are fixed per priority level, not customer-specific"),
      bullet("One year of historical data (850 sample records) is sufficient to demonstrate meaningful trends"),
      new Paragraph({ text: "", spacing: { after: 120 } }),
      h2("Constraints"),
      bullet("This is a simulated/sample dataset for portfolio purposes; it does not connect to a live support system"),
      bullet("SQL scripts are written and tested against SQLite for portability, using standard ANSI SQL syntax"),

      // 10. Success criteria
      h1("10. Success Criteria"),
      bullet("All functional requirements (FR-01 through FR-10) are demonstrated in the delivered dataset, SQL scripts, and dashboard/board"),
      bullet("SQL scripts execute with zero errors against the provided schema"),
      bullet("The project is documented clearly enough that another analyst could understand the workflow without additional explanation"),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("/home/claude/ai-query-management-system/docs/AI_Query_Management_System_Case_Study.docx", buffer);
  console.log("Saved docx");
});
