/**
 * portfolioContent.js
 * Central content data for KaiSa Feng's personal site.
 * Single source of truth — components consume from here.
 */

/* ═══════════════════════════════════════════════════════════════
   PROFILE
   ═══════════════════════════════════════════════════════════════ */
export const profile = {
  name: 'KaiSa Feng',
  title: 'Independent Product Engineer',
  roles: [
    'AI Systems',
    'Interactive Products',
    'Automation Infrastructure',
  ],
  tagline:
    'Building intelligent products, automation systems, and interactive digital experiences across the modern web.',
  // Preserved from current hero
  headlineEn: [
    'Building intelligent products',
    'for games, systems, and the web.',
  ],
  headlineZh: null, // no Chinese headline in current hero
  rolesExtended: [
    'AI Engineer',
    'Independent Product Developer',
    'Full-Stack Designer',
  ],
}

/* ═══════════════════════════════════════════════════════════════
   ABOUT — polished professional profile (synthesised from site)
   ═══════════════════════════════════════════════════════════════ */
export const about = {
  summaryEn:
    'KaiSa Feng is an AI engineer and product developer who builds intelligent systems at the intersection of gameplay, automation, and interface design. Work spans backend data pipelines, AI-driven analysis tools, and polished front-end experiences — always with a focus on clarity, performance, and thoughtful interaction.',
  summaryZh:
    'KaiSa Feng 是一名 AI 工程师与产品开发者，专注于游戏玩法、自动化与界面设计的交叉领域。工作涵盖后端数据管道、AI 驱动的分析工具与精致的前端体验，始终关注清晰度、性能与深思熟虑的交互。',
}

/* ═══════════════════════════════════════════════════════════════
   CURRENT FOCUS
   ═══════════════════════════════════════════════════════════════ */
export const currentFocus = [
  { id: 'focus-01', en: 'AI-powered gameplay systems', zh: null },
  { id: 'focus-02', en: 'Intelligent automation infrastructure', zh: null },
  { id: 'focus-03', en: 'Interactive product experiences', zh: null },
  { id: 'focus-04', en: 'Data-driven interface systems', zh: null },
  { id: 'focus-05', en: 'Experimental workflow tooling', zh: null },
  { id: 'focus-06', en: 'Frontend systems with cinematic interaction', zh: null },
]

/* ═══════════════════════════════════════════════════════════════
   PROJECTS — Selected Work
   ═══════════════════════════════════════════════════════════════ */
export const projects = [
  {
    id: 'work-01',
    num: '01 / 04',
    title: 'SpireInsight',
    descEn: 'Strategic gameplay diagnostics powered by adaptive AI systems.',
    descZh: '基于自适应 AI 系统的策略游戏复盘与诊断工具。',
    tags: ['AI Systems', 'Game Diagnostics', 'Real-time Analysis'],
    meta: [
      { dot: true, text: 'Python · PyTorch' },
      { text: 'Active Development' },
    ],
    slug: 'spire-insight',
  },
  {
    id: 'work-02',
    num: '02 / 04',
    title: 'AI Run Doctor',
    descEn: 'Behavioral analysis for complex decision-driven gameplay.',
    descZh: '面向复杂决策型游戏的行为分析与反馈系统。',
    tags: ['Behavioral AI', 'Pattern Analysis', 'Diagnostics'],
    meta: [
      { dot: true, text: 'Python · TensorFlow' },
      { text: 'Active Development' },
    ],
    slug: 'ai-run-doctor',
  },
  {
    id: 'work-03',
    num: '03 / 04',
    title: 'Automation Pipeline',
    descEn: 'Autonomous data infrastructure for scalable game intelligence.',
    descZh: '面向游戏智能分析的自动化数据基础设施。',
    tags: ['Automation', 'Data Pipeline', 'Infrastructure'],
    meta: [
      { dot: true, text: 'Python · Airflow · Spark' },
      { text: 'Production' },
    ],
    slug: 'automation-pipeline',
  },
  {
    id: 'work-04',
    num: '04 / 04',
    title: 'Product Lab',
    descEn:
      'An evolving interface system for independent product experiments.',
    descZh: '用于独立产品实验的个人交互系统。',
    tags: ['Interface Design', 'Product Systems', 'Creative Development'],
    meta: [
      { dot: true, text: 'React · Next.js · GSAP' },
      { text: 'Continuous' },
    ],
    slug: 'product-lab',
  },
]

/* ═══════════════════════════════════════════════════════════════
   SP2 PROJECT JOURNEY
   ═══════════════════════════════════════════════════════════════ */
export const projectJourney = {
  heading: {
    en: 'Project Journey',
    zh: '项目历程',
  },
  projectName: 'SP2 · AI-Powered Slay the Spire Diagnostics',
  overviewEn:
    'SP2 is a full-stack AI analytics platform designed to transform complex gameplay run data into clear strategic insights. The project combines backend data processing, automated pipelines, AI-generated analysis, and a refined front-end interface.',
  overviewZh:
    'SP2 是一个全栈 AI 游戏分析平台，用于将复杂的玩家运行数据转化为清晰的策略洞察。项目结合了后端数据处理、自动化流水线、AI 分析生成与精致的前端交互界面。',
  phases: [
    {
      num: '01',
      titleEn: 'Backend Architecture',
      titleZh: '后端架构',
      descEn:
        'Built a Python-based backend for run-data ingestion, validation, storage, and AI analysis workflows.',
      descZh:
        '构建基于 Python 的后端系统，用于运行数据导入、验证、存储与 AI 分析流程。',
    },
    {
      num: '02',
      titleEn: 'Data Automation',
      titleZh: '数据自动化',
      descEn:
        'Designed an automated pipeline for collecting, parsing, summarizing, and archiving player-submitted run data.',
      descZh:
        '设计自动化数据管道，用于收集、解析、总结与归档玩家提交的运行数据。',
    },
    {
      num: '03',
      titleEn: 'AI Integration',
      titleZh: 'AI 集成',
      descEn:
        'Integrated AI-generated summaries and strategic feedback to support performance review and decision analysis.',
      descZh:
        '集成 AI 总结与策略反馈能力，用于支持表现复盘与决策分析。',
    },
    {
      num: '04',
      titleEn: 'Frontend Experience',
      titleZh: '前端体验',
      descEn:
        'Created a responsive front-end experience focused on clarity, interaction, and polished presentation.',
      descZh:
        '构建响应式前端体验，重点关注信息清晰度、交互体验与专业呈现。',
    },
  ],
  outcomes: {
    headingEn: 'Key Outcomes',
    headingZh: '核心成果',
    items: [
      { en: 'Automated player-run analysis workflow', zh: '自动化玩家运行分析流程' },
      { en: 'AI-powered strategic summaries', zh: 'AI 驱动的策略总结' },
      { en: 'Modular backend and data structure', zh: '模块化后端与数据结构' },
      { en: 'Interactive front-end presentation', zh: '交互式前端展示' },
      { en: 'Scalable foundation for future product features', zh: '可扩展的后续产品基础' },
    ],
  },
}

/* ═══════════════════════════════════════════════════════════════
   CAPABILITIES
   ═══════════════════════════════════════════════════════════════ */
export const capabilities = [
  { num: '01', en: 'Product Engineering', zh: '产品工程' },
  { num: '02', en: 'AI Infrastructure', zh: 'AI 基础设施' },
  { num: '03', en: 'Interactive Systems', zh: '交互系统' },
  { num: '04', en: 'Automation Architecture', zh: '自动化架构' },
  { num: '05', en: 'Frontend Design', zh: '前端设计' },
  { num: '06', en: 'Backend Systems', zh: '后端系统' },
  { num: '07', en: 'Creative Development', zh: '创意开发' },
  { num: '08', en: 'Interface Motion', zh: '界面动效' },
]

/* ═══════════════════════════════════════════════════════════════
   WORKFLOW
   ═══════════════════════════════════════════════════════════════ */
export const workflow = [
  { step: '01', label: 'Research' },
  { step: '02', label: 'System Design' },
  { step: '03', label: 'Rapid Prototyping' },
  { step: '04', label: 'Frontend Experience' },
  { step: '05', label: 'Automation Infrastructure' },
  { step: '06', label: 'Iteration & Refinement' },
]

/* ═══════════════════════════════════════════════════════════════
   TECH ENVIRONMENT
   ═══════════════════════════════════════════════════════════════ */
export const techEnvironment = {
  frontend: {
    label: 'Frontend',
    items: [
      'React',
      'Next.js',
      'Vue 3',
      'GSAP',
      'Lenis',
      'Motion Design',
    ],
  },
  backend: {
    label: 'Backend',
    items: [
      'Python',
      'PyTorch',
      'TensorFlow',
      'Airflow',
      'Spark',
      'Node.js',
    ],
  },
  product: {
    label: 'Product & Systems',
    items: [
      'AI Infrastructure',
      'Automation Pipelines',
      'Data Systems',
      'Interactive Interfaces',
      'Full-Stack Architecture',
    ],
  },
}

/* ═══════════════════════════════════════════════════════════════
   PRINCIPLES
   ═══════════════════════════════════════════════════════════════ */
export const principles = [
  'Clarity over complexity.',
  'Systems over shortcuts.',
  'Execution over ideas.',
  'Good interfaces communicate silently.',
  'Technology should feel invisible when it works correctly.',
]

/* ═══════════════════════════════════════════════════════════════
   GITHUB — Built in Public
   ═══════════════════════════════════════════════════════════════ */
export const github = {
  url: 'https://github.com/fzyfhz0831-dev',
  headingEn: 'Selected work<br>in public.',
  descEn:
    'Selected experiments, product systems, and engineering work live in public.',
  descZh:
    '部分实验、产品系统与工程实践将在 GitHub 持续公开。',
  stats: [
    { value: '10+', label: 'Repositories' },
    { value: '4', label: 'Active Projects' },
    { value: '5+', label: 'Languages' },
  ],
  ctaLabel: 'View GitHub →',
}

/* ═══════════════════════════════════════════════════════════════
   CONTACT
   ═══════════════════════════════════════════════════════════════ */
export const contact = {
  headingEn:
    'Available for selected roles,<br>collaborations, and product-focused<br>freelance work.',
  headingZh: '开放工作机会、项目合作与产品型开发委托。',
  types: [
    'Full-Time Roles',
    'Contract Work',
    'Product Consulting',
    'AI Integration',
  ],
  links: [
    {
      label: 'GitHub',
      url: 'https://github.com/fzyfhz0831-dev',
      type: 'external',
    },
    {
      label: 'Email',
      url: 'mailto:fzyfhz0831@gmail.com',
      type: 'email',
    },
  ],
  availability: {
    label: 'Open to opportunities',
    status: 'available',
  },
}

/* ═══════════════════════════════════════════════════════════════
   AVAILABILITY — roles / engagement types
   ═══════════════════════════════════════════════════════════════ */
export const availability = [
  'Product Engineering',
  'AI Product Systems',
  'Frontend Development',
  'Automation Infrastructure',
  'Interactive Product Design',
  'Creative Technology Projects',
]

/* ═══════════════════════════════════════════════════════════════
   SECTION LABELS — shared bilingual headings
   ═══════════════════════════════════════════════════════════════ */
export const sectionLabels = {
  currentFocus: { en: 'Current Focus', zh: null },
  selectedWork: { en: 'Selected Work', zh: '精选项目' },
  projectJourney: { en: 'Project Journey', zh: '项目历程' },
  capabilities: { en: 'Capabilities', zh: '能力方向' },
  builtInPublic: { en: 'Built in Public', zh: '公开构建' },
  contact: { en: 'Contact', zh: '合作联系' },
}

/* ═══════════════════════════════════════════════════════════════
   NAVIGATION
   ═══════════════════════════════════════════════════════════════ */
export const navigation = {
  logo: 'KF',
  menuLabel: 'Menu',
}

/* ═══════════════════════════════════════════════════════════════
   SITE META
   ═══════════════════════════════════════════════════════════════ */
export const siteMeta = {
  title: 'KaiSa Feng — AI Engineer & Product Developer',
  description:
    'KaiSa Feng — AI Engineer, Independent Product Developer, Full-Stack Designer. Building intelligent products for games, systems, and the web.',
  lang: 'en',
}
