# MS-PPT-Style Skill v1.0.0

> 摩根士丹利经典款PPT风格生成器 - 跨系统Skill包

---

## 📦 安装方式

### 方式1：复制到Skills目录（推荐）

```bash
# QClaw
cp -r MS-PPT-Skill ~/.qclaw/workspace/skills/

# OpenClaw
cp -r MS-PPT-Skill ~/.openclaw/workspace/skills/

# WorkBuddy
cp -r MS-PPT-Skill ~/.workbuddy/workspace/skills/
```

### 方式2：作为npm包使用

```bash
npm install /path/to/MS-PPT-Skill
```

### 方式3：直接引用

```javascript
const msPPT = require("./MS-PPT-Skill");
```

---

## 🚀 快速开始

```javascript
const msPPT = require("ms-ppt-style");

// 1. 创建演示文稿
let pres = msPPT.createPresentation();

// 2. 添加封面
msPPT.addCover(pres, 
  "Strategic Analysis",
  "战略分析",
  "Research Report | 研究报告",
  "May 2026"
);

// 3. 添加内容页
msPPT.addContentPage(pres,
  "Key Findings",
  "核心发现",
  [
    { type: "bullet", en: "First point", cn: "第一点" },
    { type: "bullet", en: "Second point", cn: "第二点" }
  ]
);

// 4. 保存
pres.writeFile({ fileName: "output.pptx" });
```

---

## 🎨 API 参考

### `createPresentation()`
创建新的演示文稿对象

### `addCover(pres, titleEn, titleCn, subtitle, date)`
添加渐变背景封面

### `addContentPage(pres, titleEn, titleCn, items)`
添加带蓝色标题栏的内容页

### `addMetricsPage(pres, titleEn, titleCn, metrics)`
添加三栏指标卡片页

### `addPieChart(pres, titleEn, titleCn, data)`
添加玫瑰图/饼图

### `addRadarChart(pres, titleEn, titleCn, series)`
添加雷达图

### `addStackedBarChart(pres, titleEn, titleCn, series)`
添加堆叠条形图

---

## 🎯 完整示例

见 `test.js` - 生成包含封面、指标、内容、图表的完整演示文稿

---

## 📁 文件结构

```
MS-PPT-Skill/
├── SKILL.md          # Skill规范文档
├── index.js          # 主入口文件
├── package.json      # npm包配置
├── test.js           # 测试示例
└── README.md         # 本文件
```

---

## 🔧 系统兼容性

| 系统 | 安装路径 | 状态 |
|------|----------|------|
| QClaw | `~/.qclaw/workspace/skills/` | ✅ 原生支持 |
| OpenClaw | `~/.openclaw/workspace/skills/` | ✅ 兼容 |
| WorkBuddy | `~/.workbuddy/workspace/skills/` | ⚠️ 需测试 |

---

## 📄 License

MIT

---

> 创建：2026-05-07 | 作者：QClaw (小龙虾)
