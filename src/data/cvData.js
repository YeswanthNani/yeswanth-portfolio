import { T } from "../utils/tokens";

export const ROLES = [
  "Frontend Developer",
  "React.js Engineer",
  "JavaScript ES6+ Dev",
  "UI/UX Builder",
  "MCA Data Analytics",
];

export const SKILLS = [

  { name:"React.js",              level:92, cat:"Frontend",     color:T.cyan,    icon:"⚛️",  years:"1yr" },
  { name:"React Hooks",           level:90, cat:"Frontend",     color:"#22D3EE", icon:"🪝",  years:"1yr" },
  { name:"Context API",           level:85, cat:"Frontend",     color:T.purple,  icon:"🧠",  years:"1yr" },
  { name:"React Router",          level:86, cat:"Frontend",     color:T.sky,     icon:"🗺️",  years:"1yr" },
  { name:"JavaScript ES6+",       level:90, cat:"Frontend",     color:T.gold,    icon:"🟨",  years:"2yr" },
  { name:"HTML5",                 level:95, cat:"Frontend",     color:T.orange,  icon:"🌐",  years:"3yr" },
  { name:"CSS3",                  level:93, cat:"Frontend",     color:"#38BDF8", icon:"🎨",  years:"3yr" },
  { name:"Tailwind CSS",          level:88, cat:"Frontend",     color:T.accent,  icon:"💨",  years:"1yr" },
  { name:"Bootstrap 4",           level:80, cat:"Frontend",     color:T.violet,  icon:"🅱️",  years:"2yr" },
  { name:"Material UI",           level:75, cat:"Frontend",     color:"#42A5F5", icon:"🎭",  years:"1yr" },

  { name:"REST API Integration",  level:87, cat:"APIs & State", color:T.green,   icon:"🔗",  years:"1yr" },
  { name:"Axios",                 level:86, cat:"APIs & State", color:"#34D399", icon:"📡",  years:"1yr" },
  { name:"Fetch API",             level:85, cat:"APIs & State", color:"#6EE7B7", icon:"🌐",  years:"1yr" },
  { name:"Async / Await",         level:84, cat:"APIs & State", color:"#A78BFA", icon:"⏳",  years:"1yr" },
  { name:"SPA Architecture",      level:83, cat:"APIs & State", color:"#818CF8", icon:"🏗️",  years:"1yr" },
  { name:"Dynamic Routing",       level:84, cat:"APIs & State", color:T.sky,     icon:"🔀",  years:"1yr" },
  { name:"State Management",      level:86, cat:"APIs & State", color:T.purple,  icon:"🗃️",  years:"1yr" },

  { name:"Component Optimization",level:85, cat:"Performance",  color:T.cyan,    icon:"🚀",  years:"1yr" },
  { name:"Code Reusability",      level:88, cat:"Performance",  color:"#4ADE80", icon:"♻️",  years:"1yr" },
  { name:"Lazy Loading",          level:82, cat:"Performance",  color:T.lime,    icon:"⚡",  years:"1yr" },
  { name:"Re-render Minimization",level:85, cat:"Performance",  color:"#F0ABFC", icon:"🔁",  years:"1yr" },
  { name:"Cross-Browser Compat",  level:87, cat:"Performance",  color:"#FCD34D", icon:"🌍",  years:"1yr" },
  { name:"Mobile-First Design",   level:88, cat:"Performance",  color:"#86EFAC", icon:"📱",  years:"1yr" },

  { name:"Java OOP",              level:76, cat:"Backend & DB", color:T.rose,    icon:"☕",  years:"1yr" },
  { name:"Oracle SQL",            level:78, cat:"Backend & DB", color:"#A78BFA", icon:"🗄️",  years:"1yr" },
  { name:"RESTful API Design",    level:78, cat:"Backend & DB", color:T.green,   icon:"🔌",  years:"1yr" },
  { name:"CRUD Operations",       level:80, cat:"Backend & DB", color:"#34D399", icon:"🔧",  years:"1yr" },
  { name:"DB Query Optimization", level:76, cat:"Backend & DB", color:T.gold,    icon:"📊",  years:"1yr" },

  { name:"Git & GitHub",          level:85, cat:"Tools",        color:T.orange,  icon:"🐙",  years:"2yr" },
  { name:"VS Code",               level:92, cat:"Tools",        color:T.sky,     icon:"💻",  years:"2yr" },
  { name:"npm",                   level:84, cat:"Tools",        color:"#CB3837", icon:"📦",  years:"2yr" },
  { name:"Agile / Scrum",         level:82, cat:"Tools",        color:T.green,   icon:"🔄",  years:"1yr" },
  { name:"SDLC",                  level:80, cat:"Tools",        color:"#FCD34D", icon:"🔃",  years:"1yr" },
  { name:"Manual Testing",        level:78, cat:"Tools",        color:T.gold,    icon:"🧪",  years:"1yr" },
];

export const SKILL_CATS = ["All","Frontend","APIs & State","Performance","Backend & DB","Tools"];

export const SKILL_VIEWS = [
  {id:"orbit",    label:"Orbit Rings", icon:"◎"},
  {id:"hex",      label:"Hex Grid",    icon:"⬡"},
  {id:"terminal", label:"Terminal",    icon:">_"},
];

export const PROJECTS = [
  {
    id:1, title:"AI Assistant", cat:"React.js",
    icon:"🤖", color:T.accent,
    stack:["React.js","REST API","Axios","Async/Await","Debounce","Client-Side Cache"],
    desc:"Consumed 3rd-party REST APIs with Axios and async/await for real-time dynamic UI updates, reducing data-fetch latency using debounce and client-side caching strategies.",
    highlights:["Real-time dynamic UI updates","Debounce for latency reduction","Client-side caching strategy","3rd-party API integration"],
    year:"2025",
  },
  {
    id:2, title:"Netflix Clone", cat:"React.js",
    icon:"🎬", color:T.red,
    stack:["React.js","Context API","React Hooks","React Router","SPA"],
    desc:"Architected complete global state management with Context API and React Hooks. React Router enabled sub-100ms client-side navigation transitions across all routes.",
    highlights:["Global state via Context API","Sub-100ms navigation transitions","React Hooks throughout","Dynamic routing with React Router"],
    year:"2025",
  },
  {
    id:3, title:"Gym Management System", cat:"React.js",
    icon:"💪", color:T.cyan,
    stack:["React.js","CRUD","Tailwind CSS","Form Validation","Responsive Design"],
    desc:"Delivered full CRUD functionality with form validation and a mobile-first responsive layout supporting 100% of viewport sizes.",
    highlights:["Full CRUD operations","Mobile-first layout","100% viewport coverage","Form validation"],
    year:"2024",
  },
  {
    id:4, title:"Online Grocery Website", cat:"React.js",
    icon:"🛒", color:T.green,
    stack:["React.js","Cart Management","Checkout Flow","Mobile-First","500+ Products"],
    desc:"Built complete e-commerce flow — product listing, cart management, and checkout — serving a simulated 500+ product catalog with mobile-first design.",
    highlights:["500+ product catalog","Full cart management","Checkout flow","E-commerce architecture"],
    year:"2024",
  },
  {
    id:5, title:"Fitness Management Platform", cat:"JavaScript",
    icon:"🏃", color:T.gold,
    stack:["HTML5","CSS3","JavaScript","Flexbox","CSS Grid","DOM Manipulation","Form Validation"],
    desc:"Built a responsive workout tracking web app with real-time form validation and DOM manipulation, reducing user input errors by 60% through inline validation feedback.",
    highlights:["60% reduction in input errors","Real-time inline validation","DOM manipulation mastery","Responsive flexbox/grid layout"],
    year:"2024",
  },
  {
    id:6, title:"JavaScript Mini Apps (5)", cat:"JavaScript",
    icon:"🎮", color:T.purple,
    stack:["JavaScript","DOM Manipulation","Event Handling","HTML5","CSS3"],
    desc:"Developed 5 interactive JavaScript applications: Calculator, Stopwatch, Tic Tac Toe, Word Scramble, Rock Paper Scissors — demonstrating strong DOM and event-handling proficiency.",
    highlights:["Calculator","Stopwatch","Tic Tac Toe","Word Scramble","Rock Paper Scissors"],
    year:"2023",
  },
  {
    id:7, title:"UI Clones — 95%+ Fidelity", cat:"JavaScript",
    icon:"🖼️", color:T.pink,
    stack:["HTML5","CSS3","Flexbox","CSS Grid","JavaScript","Pixel-Perfect"],
    desc:"Engineered 3 pixel-accurate responsive UI clones — Facebook, LinkedIn, Knight Bite — achieving 95%+ visual fidelity using advanced CSS Flexbox and Grid layouts.",
    highlights:["Facebook UI Clone","LinkedIn UI Clone","Knight Bite UI Clone","95%+ visual fidelity"],
    year:"2023",
  },
];

export const EXPERIENCE = [
  {
    role:"Associate Engineer — Frontend Developer",
    company:"Basel Dynamics Tech Solutions Pvt. Ltd, Bengaluru",
    period:"April 2025 – Present",
    type:"work",
    badge:"Full-Time",
    color:T.accent,
    points:[
      "Engineered 5+ production-grade responsive React.js web apps using JavaScript ES6+, Tailwind CSS, HTML5 & CSS3, reducing page load time by 30%",
      "Architected a reusable React component library of 40+ modular components, cutting cross-team development time by 25% and standardizing UI consistency",
      "Accelerated feature delivery by 20% by integrating RESTful APIs using Axios & Fetch API, paired with React Router for seamless SPA navigation",
      "Eliminated redundant re-renders by 40% by refactoring global state with Context API and React Hooks, improving responsiveness and UX",
      "Achieved zero cross-browser defects across Chrome, Firefox, Safari, and Edge by enforcing mobile-first responsive design",
      "Maintained 100% Git commit integrity across a 6-member Agile/Scrum team — all sprints on schedule with zero merge conflicts",
    ],
  },
  {
    role:"Software Development Intern",
    company:"JSpiders, Bengaluru",
    period:"September 2024 – April 2025",
    type:"work",
    badge:"Internship",
    color:T.cyan,
    points:[
      "Developed 8+ Java backend modules using OOP design patterns (MVC, Singleton), increasing system processing efficiency by 20% and reducing code redundancy by 30%",
      "Optimized 15+ complex Oracle SQL queries using indexing, joins, and stored procedures, improving database retrieval performance by 35%",
      "Bridged full-stack integration by aligning backend API contracts with frontend React teams, reducing integration bugs by 50%",
      "Executed complete SDLC — requirement analysis, development, manual testing, and deployment — across 3 client-facing projects within Agile sprint cycles",
    ],
  },
  {
    role:"Master of Computer Applications (MCA)",
    company:"Jain University, Bengaluru, Karnataka",
    period:"2025 – Expected 2027",
    type:"edu",
    badge:"Pursuing",
    color:T.purple,
    points:["Specialisation: Data Analytics","Expected graduation: 2027","Applying data analytics to real-world software problems"],
  },
  {
    role:"Bachelor of Science (BSc)",
    company:"Govt. First Grade College, Kolar Gold Fields (KGF), Karnataka",
    period:"2020 – 2023",
    type:"edu",
    badge:"Completed",
    color:T.gold,
    points:["Bachelor of Science — Graduated 2023"],
  },
];

export const CERTS = [
  {
    name:"Full Stack Development - Web Technologies, React.js, SQL",
    org:"JSpiders Hebbal",
    detail:"Full stack: HTML, CSS, JS, React.js, SQL fundamentals",
    year:"April 2025",
    icon:"🏆",
    color:T.accent,
  },
  {
    name:"Core Java and Web Development",
    org:"JSpiders Hebbal",
    detail:"Core Java OOP, Web development fundamentals",
    year:"April 2025",
    icon:"☕",
    color:T.gold,
  },
  {
    name:"Software Testing - Manual Testing, Agile, Core Java",
    org:"QSpiders Hebbal",
    detail:"Manual Testing methodologies, Agile, Core Java",
    year:"April 2025",
    icon:"🧪",
    color:T.green,
  },
  {
    name:"AI Python Programming - 200 Hrs, Grade A+",
    org:"ID Tech / NSDC / Skill India",
    detail:"Cert No: IDF/KT/BAN/PYT/2023/590",
    year:"2023",
    icon:"🤖",
    color:T.cyan,
  },
  {
    name:"AI and Machine Learning at NASA - Appreciation",
    org:"Vijesha IT Services LLP / MSME / DPIIT",
    detail:"Appreciation Certificate — AI & ML at NASA",
    year:"–",
    icon:"🚀",
    color:T.purple,
  },
  {
    name:"Library Automation and Networking",
    org:"Govt. First Grade College KGF",
    detail:"Library automation systems & networking",
    year:"January 2023",
    icon:"📚",
    color:T.orange,
  },
];