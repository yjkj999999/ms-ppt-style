/**
 * Test script for MS-PPT-Style Skill
 * Generates a sample presentation
 */

const msPPT = require("./index.js");

// Create presentation
let pres = msPPT.createPresentation();
pres.title = "Test Presentation";

// Add cover
msPPT.addCover(pres, 
  "Strategic Investment Analysis",
  "战略投资分析",
  "Research Report | 研究报告",
  "May 2026"
);

// Add metrics page
msPPT.addMetricsPage(pres,
  "Key Metrics",
  "关键指标",
  [
    { label: "Total Investment", value: "$4.2B", sub: "Capital Deployed" },
    { label: "Portfolio Value", value: "$300B+", sub: "Estimated" },
    { label: "Companies", value: "8", sub: "Strategic Bets" }
  ]
);

// Add content page with bullets
msPPT.addContentPage(pres,
  "Investment Thesis",
  "投资论点",
  [
    { type: "bullet", en: "Diversified portfolio across high-growth sectors", cn: "投资组合横跨高增长领域" },
    { type: "bullet", en: "Strategic alignment with core ecosystem", cn: "与核心生态系统战略对齐" },
    { type: "bullet", en: "Long-term value creation through disruption", cn: "通过颠覆创造长期价值" }
  ]
);

// Add pie chart
msPPT.addPieChart(pres,
  "Sector Distribution",
  "行业分布",
  [
    { label: "AI / 人工智能", value: 380 },
    { label: "Fintech / 金融科技", value: 150 },
    { label: "Data / 数据", value: 134 },
    { label: "Space / 太空", value: 100 },
    { label: "Others / 其他", value: 55 }
  ]
);

// Add radar chart
msPPT.addRadarChart(pres,
  "Dimension Analysis",
  "维度分析",
  [
    {
      name: "SpaceX",
      labels: ["Growth", "Market", "Moat", "Synergy", "Risk"],
      values: [90, 95, 85, 70, 60]
    },
    {
      name: "Anthropic",
      labels: ["Growth", "Market", "Moat", "Synergy", "Risk"],
      values: [95, 100, 90, 85, 55]
    }
  ]
);

// Add stacked bar
msPPT.addStackedBarChart(pres,
  "Capital Allocation",
  "资本配置",
  [
    {
      name: "Disclosed",
      labels: ["SpaceX", "Anthropic", "Others"],
      values: [0.9, 3.0, 0]
    },
    {
      name: "Estimated",
      labels: ["SpaceX", "Anthropic", "Others"],
      values: [0, 0, 1.5]
    }
  ]
);

// Save
pres.writeFile({ fileName: "MS-Style-Test.pptx" })
  .then(() => console.log("✅ Test presentation generated: MS-Style-Test.pptx"))
  .catch(err => console.error("❌ Error:", err));
