export type PortfolioProject = {
  id: string;
  index: string;
  sector: string;
  title: string;
  year: string;
  role: string;
  image: string;
  accent: "mint" | "yellow" | "coral";
  summary: string;
  challenge: string;
  approach: string[];
  outcome: string;
  tags: string[];
};

export const profile = {
  name: "LI",
  title: "UI DESIGN LEAD",
  email: "hello@li.design",
  location: "CHINA / REMOTE",
  availability: "OPEN FOR SELECTED PROJECTS",
  statement: "把复杂业务组织成清晰、可信、可持续交付的数字体验。",
  summary:
    "9 年 UI 设计与团队管理经验，覆盖 APP、Web 与数据可视化大屏，长期服务教育和气象行业。",
};

export const experienceStats = [
  { value: "09", label: "年设计经验" },
  { value: "05", label: "当前团队成员" },
  { value: "20+", label: "过往团队规模" },
  { value: "3", label: "APP / WEB / 大屏" },
];

export const capabilities = [
  {
    index: "01",
    title: "复杂业务可视化",
    english: "Complex Systems",
    description: "从气象数据、业务流程到指挥场景，建立信息层级和视觉秩序。",
  },
  {
    index: "02",
    title: "跨端体验统一",
    english: "Cross-platform UX",
    description: "统筹 APP、Web 与大屏体验，让不同终端共享一致的设计语言。",
  },
  {
    index: "03",
    title: "设计团队交付",
    english: "Design Leadership",
    description: "制定方向、拆解任务、把控质量，推动设计与产品、研发协同落地。",
  },
];

export const projects: PortfolioProject[] = [
  {
    id: "weather-command",
    index: "01",
    sector: "METEOROLOGY / GIS",
    title: "气象业务融合工作台",
    year: "2025",
    role: "UI LEAD / PRODUCT DESIGN",
    image: "works/ops-dashboard.svg",
    accent: "mint",
    summary:
      "将地图、雷达、站点、航迹与预警信息组织进同一个任务工作台，让复杂气象数据真正服务于判断与协同。",
    challenge:
      "多源数据密度高、状态变化快，桌面端与指挥大屏还需要共享同一套业务逻辑和视觉语言。",
    approach: [
      "围绕任务链路重新梳理信息优先级",
      "建立地图、图表、告警与时间轴的统一规范",
      "用高保真原型推动产品、研发和业务共同评审",
    ],
    outcome:
      "形成可复用的气象 GIS 界面框架，覆盖监测、研判、预警与复盘等核心场景。",
    tags: ["GIS", "DATA VIS", "COMMAND SCREEN"],
  },
  {
    id: "learning-mobile",
    index: "02",
    sector: "EDUCATION / MOBILE",
    title: "学习产品移动端体验",
    year: "2024",
    role: "PRODUCT DESIGN / UI",
    image: "works/mobile-banking.svg",
    accent: "yellow",
    summary:
      "围绕学习目标、任务节奏与反馈机制，重构移动端核心路径，让学生更容易知道下一步该做什么。",
    challenge:
      "课程、练习、反馈和成长信息分散在不同入口，用户在高频使用中需要更低的理解成本。",
    approach: [
      "以学习任务为主线重排导航与首页信息",
      "统一课程状态、进度与反馈的表达方式",
      "通过组件规范提升多业务模块的交付一致性",
    ],
    outcome:
      "建立从首页到学习任务的连续体验，并沉淀适用于后续业务扩展的移动端组件模式。",
    tags: ["APP", "UX STRATEGY", "DESIGN SYSTEM"],
  },
  {
    id: "design-language",
    index: "03",
    sector: "SYSTEM / MULTI-PLATFORM",
    title: "跨端设计系统",
    year: "2024",
    role: "DESIGN LEAD",
    image: "works/design-system.svg",
    accent: "coral",
    summary:
      "把零散的界面经验沉淀为可复用的设计语言，让产品、设计和研发对体验质量拥有同一套判断标准。",
    challenge:
      "多产品并行时组件命名、状态和视觉规则逐渐分叉，重复设计与沟通成本持续增加。",
    approach: [
      "从高频业务场景反推基础组件和设计变量",
      "补齐组件状态、用法边界与跨端适配规则",
      "把评审、版本记录和研发验收纳入治理流程",
    ],
    outcome:
      "形成可维护的组件与规则体系，支撑 APP、Web 和可视化大屏的持续演进。",
    tags: ["TOKENS", "COMPONENTS", "GOVERNANCE"],
  },
];
