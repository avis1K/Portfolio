export interface Project {
  id: string;
  title: string;
  category: string;
  industry: string;
  description: string;
  image: string;
  tags: string[];
  challenge: string;
  solution: string;
  impact: {
    metric: string;
    value: string;
  }[];
  duration: string;
  role: string;
  tools: string[];
}

export const projects: Project[] = [
  {
    id: "dunhind-ecommerce",
    title: "Dunhind E-Commerce SaaS Platform",
    category: "Enterprise SaaS",
    industry: "E-commerce & Enterprise",
    description: "A comprehensive ERP platform offering CRM, E3E payroll, dashboards, and project management tools for enterprise businesses.",
    image: "https://images.unsplash.com/photo-1768987439370-bd60d3d0b28b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBzaG9wcGluZyUyMG1vYmlsZSUyMGFwcHxlbnwxfHx8fDE3NzQwMDA2OTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["SaaS Platform", "Enterprise", "E-commerce", "CRM", "ERP"],
    challenge: "Enterprise businesses needed a unified platform to manage CRM, payroll, project management, and dashboards. Existing solutions were fragmented, leading to inefficiencies and poor data integration across departments.",
    solution: "Designed a comprehensive B2C SaaS platform with integrated CRM, E3E payroll system, project management tools, and analytical dashboards. Focused on optimizing filtering and product discovery workflows to streamline enterprise operations. Created wireframes and prototypes for scalable user profiles.",
    impact: [
      { metric: "User Satisfaction", value: "+25%" },
      { metric: "Turnaround Cycles", value: "-15%" },
      { metric: "Product Discovery", value: "+40%" },
      { metric: "Workflow Efficiency", value: "+35%" }
    ],
    duration: "May 2023 - Present",
    role: "Senior UI/UX Designer",
    tools: ["Figma", "FigJam", "Axure RP", "Zeplin", "Google Analytics"]
  },
  {
    id: "intellimag",
    title: "IntelliMag - AI Computer Vision Platform",
    category: "AI/ML Platform",
    industry: "Artificial Intelligence",
    description: "An AI-powered image analysis platform using Azure services for intelligent image tagging and computer vision solutions.",
    image: "https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFseXRpY3MlMjBkYXNoYm9hcmQlMjBkZXNpZ258ZW58MXx8fHwxNzc0MDAwNjk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["AI/ML", "Computer Vision", "Azure", "SaaS", "Image Processing"],
    challenge: "Businesses struggled with manual image analysis and tagging, which was time-consuming and prone to errors. They needed an automated solution that could scale with their growing image libraries.",
    solution: "Delivered a scalable UI supporting seamless image upload and AI-powered image tagging system using Azure computer vision services. Created comprehensive wireframes, storyboards, and interaction flows that made complex AI functionality accessible to non-technical users.",
    impact: [
      { metric: "Processing Speed", value: "+300%" },
      { metric: "Tagging Accuracy", value: "95%" },
      { metric: "User Adoption", value: "+85%" },
      { metric: "Manual Effort", value: "-80%" }
    ],
    duration: "2022 - 2023",
    role: "UI/UX Designer",
    tools: ["Figma", "Framer", "Azure", "Invision", "FigJam"]
  },
  {
    id: "agriculture-mobile",
    title: "Agriculture Mobile Platform",
    category: "Mobile Application",
    industry: "Agriculture & AgriTech",
    description: "A native Android and iOS mobile app serving 850K+ farmers with real-time inventory and order management capabilities.",
    image: "https://images.unsplash.com/photo-1770097320291-08fc5ba9f7d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBsZWFybmluZyUyMHBsYXRmb3JtfGVufDF8fHx8MTc3MzkyMjUyMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["Mobile App", "Agriculture", "Real-time", "Native App", "IoT"],
    challenge: "Farmers lacked access to real-time inventory tracking and order management systems, leading to supply chain inefficiencies and lost revenue opportunities. The solution needed to work in low-connectivity rural areas.",
    solution: "Designed intuitive native Android and iOS applications optimized for farmers with varying digital literacy levels. Created screens for real-time inventory tracking and order management that work seamlessly even in low-bandwidth environments. Focused on simple, clear interactions with minimal text.",
    impact: [
      { metric: "Active Users", value: "850K+" },
      { metric: "Order Processing", value: "+65%" },
      { metric: "Inventory Accuracy", value: "+78%" },
      { metric: "User Engagement", value: "+92%" }
    ],
    duration: "2021 - 2022",
    role: "Senior UI/UX Designer",
    tools: ["Figma", "Sketch", "Zeplin", "Google Analytics", "InVision"]
  },
  {
    id: "affine-research-portal",
    title: "Affine Analytics - Research Portal",
    category: "Analytics Platform",
    industry: "Analytics & Business Intelligence",
    description: "An enterprise research portal and dashboard platform for data-driven insights and analytics visualization.",
    image: "https://images.unsplash.com/photo-1748439435495-722cc1728b7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW50ZWNoJTIwYmFua2luZyUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NzQwMDA2OTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["Analytics", "Dashboard", "Research Portal", "Enterprise", "Data Viz"],
    challenge: "Research teams struggled with fragmented data sources and inconsistent design patterns, leading to low product adoption (under 40%) and difficulty extracting meaningful insights from complex datasets.",
    solution: "Increased product adoption through improved research portal and dashboard UX. Used analytics insights and A/B testing to drive engagement improvements. Created a transparent design system with comprehensive guidelines that reduced design cycle time by 50% through reusable DS components. Collaborated closely with cross-functional stakeholders including product, development, and engineering teams.",
    impact: [
      { metric: "Product Adoption", value: "+25%" },
      { metric: "Design Cycle Time", value: "-50%" },
      { metric: "User Engagement", value: "+45%" },
      { metric: "Task Completion", value: "+38%" }
    ],
    duration: "May 2019 - July 2023",
    role: "UI/UX Designer (Contract)",
    tools: ["Figma", "Adobe Creative Suite", "Google Analytics", "Axure RP"]
  },
  {
    id: "fintech-platform",
    title: "Dunhind Fintech Platform",
    category: "Fintech",
    industry: "Finance & Technology",
    description: "A revamped fintech product with enhanced UX strategy for enterprise application platform serving financial institutions.",
    image: "https://images.unsplash.com/photo-1767449441925-737379bc2c4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwbWVkaWNhbCUyMGFwcCUyMGludGVyZmFjZXxlbnwxfHx8fDE3NzM5ODk3Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["Fintech", "Enterprise", "Web Platform", "Design Systems"],
    challenge: "The existing fintech platform had poor UX, inconsistent design patterns, and lacked scalability. Users found it difficult to navigate complex financial workflows, and the absence of a design system slowed down development.",
    solution: "Revamped the entire fintech product UX strategy for the enterprise application platform. Created detailed user personas, wireframes, and high-fidelity prototypes. Worked with agile product leadership and engineering teams to align design with business goals. Led the adoption of a scalable design system, significantly improving UI consistency across all touchpoints. Executed a complete digital product website and identity overhaul.",
    impact: [
      { metric: "UI Consistency", value: "+90%" },
      { metric: "Development Speed", value: "+45%" },
      { metric: "User Satisfaction", value: "+58%" },
      { metric: "Design Scalability", value: "+75%" }
    ],
    duration: "May 2023 - Present",
    role: "Senior UI/UX Designer",
    tools: ["Figma", "FigJam", "Framer", "Zeplin", "Google Analytics"]
  },
  {
    id: "itc-multivertical",
    title: "ITC India - Multi-Vertical Platform",
    category: "Enterprise",
    industry: "FMCG & Retail",
    description: "Design coordination for ITC India's digital platforms spanning 5 business verticals with improved user experience.",
    image: "https://images.unsplash.com/photo-1605108222700-0d605d9ebafe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZGVsaXZlcnklMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzczOTU4NDgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["Enterprise", "Multi-vertical", "Design System", "User Research"],
    challenge: "ITC India needed a unified design approach across 5 different business verticals. High user friction (over 30%) and fragmented experiences across touchpoints led to poor engagement and conversion.",
    solution: "Led design sprints and customer stakeholder planning sessions across 5 verticals. Reduced user friction by 25% through improved navigation and information architecture. Conducted extensive user interviews, surveys, and usability testing to understand diverse user needs. Built out a centralized design system that improved cross-team collaboration and ensured consistency across all verticals.",
    impact: [
      { metric: "User Friction", value: "-25%" },
      { metric: "Navigation Efficiency", value: "+42%" },
      { metric: "Team Collaboration", value: "+65%" },
      { metric: "Cross-vertical Consistency", value: "+80%" }
    ],
    duration: "June 2021 - March 2024",
    role: "Senior Design Coordinator (UI/UX)",
    tools: ["Figma", "Adobe Creative Suite", "Axure RP", "InVision"]
  },
  {
    id: "cidc-consumer-products",
    title: "CIDC Consumer Digital Products",
    category: "Consumer Products",
    industry: "Consumer Technology",
    description: "Responsive UI design and user flows for consumer-facing digital products with enhanced usability.",
    image: "https://images.unsplash.com/photo-1701686794404-3670ea43687e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBib29raW5nJTIwYXBwJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc3Mzk2NzUzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["Consumer Products", "Responsive Design", "Design Systems", "A/B Testing"],
    challenge: "Consumer digital products had low task completion rates (around 55%) and poor user retention. The lack of consistent design systems and usability components created confusion and friction in user journeys.",
    solution: "Designed responsive UI and user flows for consumer digital products with a focus on usability and aesthetics. Built and maintained comprehensive design systems and reusable usability components. Improved task completion rates by 15% through iterative A/B testing and user feedback. Increased user retention by 30% through strategic UX enhancements focusing on onboarding and core user flows.",
    impact: [
      { metric: "Task Completion", value: "+15%" },
      { metric: "User Retention", value: "+30%" },
      { metric: "Design Consistency", value: "+70%" },
      { metric: "User Satisfaction", value: "+42%" }
    ],
    duration: "Oct 2018 - May 2021",
    role: "Senior Graphics Designer (UI/UX)",
    tools: ["Figma", "Adobe Creative Suite", "Sketch", "InVision"]
  },
  {
    id: "saas-dashboard",
    title: "Enterprise SaaS Dashboard",
    category: "SaaS",
    industry: "SaaS & Enterprise",
    description: "A comprehensive dashboard solution for SaaS products with streamlined workflows and data visualization.",
    image: "https://images.unsplash.com/photo-1652498196118-4577d5f6abd5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBVSSUyMGRlc2lnbmVyJTIwd29ya3NwYWNlfGVufDF8fHx8MTc3NDAwMDY5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["SaaS", "Dashboard", "Enterprise", "Data Visualization"],
    challenge: "Enterprise users struggled with complex data visualization and inefficient workflows in SaaS dashboards. Poor information architecture made it difficult to access critical insights quickly.",
    solution: "Designed intuitive SaaS dashboards with focus on data visualization, workflow optimization, and scalable design patterns. Created high-fidelity handoffs that ensure pixel-perfect implementation. Streamlined user journeys to reduce cognitive load and improve decision-making speed.",
    impact: [
      { metric: "User Productivity", value: "+50%" },
      { metric: "Data Comprehension", value: "+60%" },
      { metric: "Workflow Speed", value: "+45%" },
      { metric: "User Engagement", value: "+55%" }
    ],
    duration: "2020 - 2023",
    role: "Senior Product Designer",
    tools: ["Figma", "Framer", "FigJam", "Google Analytics", "Zeplin"]
  },
  {
    id: "comprehensive-design-system",
    title: "Enterprise Design System & Component Library",
    category: "Design Systems",
    industry: "Design Systems & UX Architecture",
    description: "A comprehensive design system and component library with extensive documentation, wireframes, and reusable patterns for scalable product development.",
    image: "figma:asset/477adb9d9115ae201afdc754c6b30f68823dfed8.png",
    tags: ["Design Systems", "Component Library", "Documentation", "UI Patterns", "Scalability"],
    challenge: "Multiple product teams were building interfaces independently, leading to inconsistent user experiences, duplicated design efforts, and inefficient development cycles. Without a centralized design system, maintaining brand consistency across 20+ products became nearly impossible, and designers spent 60% of their time recreating common components.",
    solution: "Led the creation of a comprehensive enterprise design system from the ground up, including extensive component documentation, design tokens, interaction patterns, and accessibility guidelines. Built a scalable component library with detailed usage documentation, wireframes, and code examples. Established governance processes and conducted training sessions for 15+ cross-functional teams. Created comprehensive documentation covering atomic design principles, component anatomy, spacing systems, typography scales, and responsive grid systems.",
    impact: [
      { metric: "Design Efficiency", value: "+75%" },
      { metric: "Development Speed", value: "+60%" },
      { metric: "Brand Consistency", value: "+95%" },
      { metric: "Component Reuse", value: "+85%" }
    ],
    duration: "2022 - 2024",
    role: "Lead Design Systems Architect",
    tools: ["Figma", "FigJam", "Storybook", "Zeroheight", "Zeplin", "Git"]
  }
];

export const skills = {
  design: [
    "Product Design",
    "User Experience Design",
    "Usability Testing",
    "Design Research",
    "Design Systems",
    "User Research & Testing",
    "Interaction Design",
    "Responsive Design"
  ],
  tools: [
    "Figma",
    "Framer",
    "FigJam",
    "InVision",
    "Adobe Creative Suite",
    "Sketch",
    "Axure RP",
    "Zeplin"
  ],
  research: [
    "User Journey Mapping",
    "Usability Testing",
    "A/B Testing & QA",
    "User Interviews",
    "Surveys & Analytics",
    "Heuristic Evaluation",
    "Metrics & Analytics",
    "Google Analytics"
  ],
  technical: [
    "Wireframing & Prototyping",
    "Infographics",
    "UX Strategy",
    "Accessibility",
    "Design Handoffs",
    "Agile Methodology",
    "Cross-functional Collaboration",
    "High-fidelity Prototypes"
  ]
};

export const industries = [
  "E-commerce & Enterprise",
  "Artificial Intelligence",
  "Agriculture & AgriTech",
  "Analytics & Business Intelligence",
  "Finance & Technology",
  "FMCG & Retail",
  "Consumer Technology",
  "SaaS & Enterprise",
  "Design Systems & UX Architecture"
];