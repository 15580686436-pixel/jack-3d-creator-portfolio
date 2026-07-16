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
    sector: "AVIATION / RADAR / GIS",
    title: "机载雷达气象飞行试验系统",
    year: "2026",
    role: "UI LEAD / PRODUCT DESIGN",
    image: "works/weather/aviation-radar.png",
    accent: "mint",
    summary:
      "把雷达回波、飞行航迹、气象产品和任务计划组织进同一套保障环境，让试验过程可以实时判断、协同与复盘。",
    challenge:
      "飞行任务、设备状态与多源气象数据同时变化，信息密度高，且需要在大屏与桌面端保持一致的业务判断。",
    approach: [
      "围绕飞行计划、实时追踪和试验复盘重建任务链路",
      "统一航迹、雷达单体、站点与时间轴的可视语言",
      "通过高保真交互原型完成多角色业务评审",
    ],
    outcome:
      "形成覆盖计划管理、融合显示、实时追踪和数据回放的完整试验工作台。",
    tags: ["RADAR", "FLIGHT PATH", "COMMAND UI"],
  },
  {
    id: "smart-weather-gis",
    index: "02",
    sector: "METEOROLOGY / GIS",
    title: "智慧气象 GIS 平台",
    year: "2026",
    role: "UI LEAD / EXPERIENCE DESIGN",
    image: "works/weather/windy-gis.png",
    accent: "yellow",
    summary:
      "围绕区域风场、降水、温度与站点监测建立全屏气象工作台，让地图成为研判的主操作界面。",
    challenge:
      "实时图层、时间预报和空间查询需要同时可见，但不能遮挡地图，也不能让高频操作变得冗长。",
    approach: [
      "建立地图中心、图层控制与底部时间轴的稳定骨架",
      "用颜色、粒子和透明度区分不同气象变量",
      "补齐桌面和移动端的响应式交互策略",
    ],
    outcome:
      "交付可直接演示的高保真气象 GIS 原型，覆盖核心图层切换、时间预报和站点查询。",
    tags: ["WIND FIELD", "FORECAST", "MAP UI"],
  },
  {
    id: "energy-weather",
    index: "03",
    sector: "ENERGY / CLIMATE DATA",
    title: "能源气象服务系统",
    year: "2025",
    role: "DESIGN LEAD / UI",
    image: "works/weather/energy-service.png",
    accent: "coral",
    summary:
      "将光伏、风功率密度、气温和地形等资源数据整合到地图服务中，为能源选址与资源评估提供清晰入口。",
    challenge:
      "多种能源气象指标量纲不同、颜色复杂，用户还需要从全球地图快速进入具体站点与评估结果。",
    approach: [
      "统一图层分类、图例、单位和地图选择模式",
      "建立从资源浏览到站点评估的连续信息架构",
      "用可复用组件支撑多种能源指标持续扩展",
    ],
    outcome:
      "形成覆盖地图浏览、站点分析、资源评估与报告输出的能源气象产品框架。",
    tags: ["SOLAR", "RESOURCE MAP", "DATA SERVICE"],
  },
];
