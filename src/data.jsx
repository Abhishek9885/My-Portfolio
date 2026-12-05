import { FaHtml5, FaCss3Alt, FaDatabase, FaBrain, FaShieldAlt, FaJava, FaPython, FaRobot, FaGitAlt, FaReact, FaNodeJs, FaPlug } from "react-icons/fa";
import { SiMongodb, SiJavascript, SiCplusplus, SiMysql, SiExpress, SiNextdotjs, SiTypescript, SiPrisma, SiFastapi, SiTailwindcss, SiPostgresql, SiRedis, SiZod } from "react-icons/si";

import certi1 from "./assets/certi1.jpg";
import certi2 from "./assets/certi2.jpg";
import certi3 from "./assets/certi3.jpg";
import certi4 from "./assets/certi4.jpg";
import certi5 from "./assets/certi5.jpg";
import certi6 from "./assets/certi6.jpg";
import certi7 from "./assets/certi7.jpg";
import certi8 from "./assets/certi8.jpg";

export const roles = ["Full Stack Developer", "Applied AI Engineer", "CSE Student", "Tech Enthusiast"];

export const education = [
  {
    institution: "Lovely Professional University",
    location: "Phagwara, Punjab",
    degree: "B.Tech — Computer Science and Engineering",
    score: "CGPA: 7.20",
    period: "Aug '24 – Present",
  },
  {
    institution: "M.V.M Public School",
    location: "Sonbhadra, Uttar Pradesh",
    degree: "Intermediate (Class XII)",
    score: "72.2%",
    period: "Apr '22 – Mar '23",
  },
  {
    institution: "M.V.M Public School",
    location: "Sonbhadra, Uttar Pradesh",
    degree: "Matriculation (Class X)",
    score: "76%",
    period: "Apr '20 – Mar '21",
  },
];

export const certificates = [
  {
    title: "Oracle AI Database Certified Foundations Associate",
    issuer: "Oracle",
    date: "Aug '26",
  },
  {
    title: "Data Structures and Algorithms",
    issuer: "Cypher Schools",
    date: "Jul '26",
  },
  { img: certi3, title: "MongoDB Developer's Toolkit: CRUD (GeeksforGeeks)" },
  { img: certi2, title: "Certified in C++ (Infosys Springboard)" },
  { img: certi5, title: "C Programming with Proctored Exam (Code Tantra)" },
  { img: certi1, title: "WEB-A-THON 24 Hackathon" },
  { img: certi4, title: "Effective Communication" },
  { img: certi6, title: "Cyber Security" },
  { img: certi7, title: "WEB-A-THON 2.0" },
  { img: certi8, title: "Java Certificate" },
  {
    img: "https://drive.google.com/thumbnail?id=1qw05CUVfesjBudpbTiA5SS0djwEyhrL1&sz=w1200",
    previewUrl: "https://drive.google.com/file/d/1qw05CUVfesjBudpbTiA5SS0djwEyhrL1/preview",
    title: "Hackathon Certificate"
  }
];

export const achievements = [
  {
    platform: "LeetCode",
    url: "https://leetcode.com/u/Abhishek_9415/",
    title: "200+ DSA Problems Solved",
    count: "200+",
    description: "Solved 200+ DSA problems on LeetCode, strengthening problem-solving and algorithmic thinking."
  },
  {
    platform: "Hackathon",
    title: "Top 10 Hackathon Rank",
    count: "Top 10",
    description: "Secured a Top 10 rank in a competitive hackathon among 100+ participating teams."
  }
];

export const skills = [
  { name: "HTML5", icon: <FaHtml5 />, glow: "#f97316", level: "Expert", dots: 5, desc: "Built semantic, accessible pages and multi-section portfolio layouts." },
  { name: "CSS3", icon: <FaCss3Alt />, glow: "#38bdf8", level: "Advanced", dots: 4, desc: "Crafted animations and responsive layouts using Flexbox & Grid." },
  { name: "Tailwind CSS", icon: <SiTailwindcss />, glow: "#22d3ee", level: "Advanced", dots: 4, desc: "Designed rapid, responsive UI systems including Tailwind CSS v4." },
  { name: "JavaScript", icon: <SiJavascript />, glow: "#facc15", level: "Advanced", dots: 4, desc: "Built dynamic UIs, async workflows & REST API integrations." },
  { name: "TypeScript", icon: <SiTypescript />, glow: "#3178c6", level: "Advanced", dots: 4, desc: "Enforced strict end-to-end type safety across frontends and APIs." },
  { name: "React.js", icon: <FaReact />, glow: "#61dafb", level: "Advanced", dots: 4, desc: "Developed React 19 SPAs with custom hooks & URL-driven state." },
  { name: "Next.js", icon: <SiNextdotjs />, glow: "#e2e8f0", level: "Advanced", dots: 4, desc: "Built Next.js 16 full-stack apps with SSR, routing & NextAuth v5." },
  { name: "Node.js", icon: <FaNodeJs />, glow: "#4ade80", level: "Advanced", dots: 4, desc: "Built scalable REST APIs, workers & server-side logic." },
  { name: "Express.js", icon: <SiExpress />, glow: "#cbd5e1", level: "Advanced", dots: 4, desc: "Engineered Express 5 services, OAuth sessions & CSRF protection." },
  { name: "Python", icon: <FaPython />, glow: "#facc15", level: "Intermediate", dots: 3, desc: "Built FastAPI AI services, LangGraph workflows & pytest suites." },
  { name: "FastAPI", icon: <SiFastapi />, glow: "#10b981", level: "Intermediate", dots: 3, desc: "Developed high-performance Python AI microservices with Pydantic/mypy." },
  { name: "LangGraph & RAG", icon: <FaRobot />, glow: "#38bdf8", level: "Intermediate", dots: 3, desc: "Built hybrid RAG pipelines over pgvector & full-text search with RRF." },
  { name: "AI / LLMs", icon: <FaBrain />, glow: "#a78bfa", level: "Intermediate", dots: 3, desc: "Integrated OpenAI, Anthropic, Google Gemini & Groq models." },
  { name: "PostgreSQL", icon: <SiPostgresql />, glow: "#60a5fa", level: "Intermediate", dots: 3, desc: "Used pgvector, transactional outbox patterns & relational schemas." },
  { name: "Prisma ORM", icon: <SiPrisma />, glow: "#94a3b8", level: "Advanced", dots: 4, desc: "Modeled databases with Prisma ORM 7, migrations & optimized queries." },
  { name: "MongoDB", icon: <SiMongodb />, glow: "#4db561", level: "Intermediate", dots: 3, desc: "Designed NoSQL schemas & CRUD workflows with Mongoose." },
  { name: "MySQL", icon: <SiMysql />, glow: "#818cf8", level: "Intermediate", dots: 3, desc: "Wrote optimized SQL queries, joins & managed relational schemas." },
  { name: "Neon DB", icon: <FaDatabase />, glow: "#22c55e", level: "Intermediate", dots: 3, desc: "Used serverless PostgreSQL for scalable cloud-native storage." },
  { name: "Redis & BullMQ", icon: <SiRedis />, glow: "#ef4444", level: "Intermediate", dots: 3, desc: "Powered asynchronous background workers & reliable job queues." },
  { name: "WebSockets", icon: <FaPlug />, glow: "#34d399", level: "Intermediate", dots: 3, desc: "Implemented real-time bi-directional client-server communication." },
  { name: "Zod", icon: <SiZod />, glow: "#3b82f6", level: "Intermediate", dots: 3, desc: "Shared runtime schema validation contracts across services." },
  { name: "NextAuth", icon: <FaShieldAlt />, glow: "#94a3b8", level: "Intermediate", dots: 3, desc: "Implemented NextAuth v5 & Google OIDC HttpOnly authentication." },
  { name: "C++", icon: <SiCplusplus />, glow: "#60a5fa", level: "Advanced", dots: 4, desc: "Solved 200+ DSA problems & built OOP-based systems." },
  { name: "Java", icon: <FaJava />, glow: "#fb923c", level: "Intermediate", dots: 3, desc: "Applied object-oriented programming & core Java fundamentals." },
  { name: "C", icon: <span className="font-bold text-lg">C</span>, glow: "#d1d5db", level: "Intermediate", dots: 3, desc: "Mastered pointers, memory management & core algorithms." },
  { name: "Git & GitHub", icon: <FaGitAlt />, glow: "#f97316", level: "Advanced", dots: 4, desc: "Version control, collaborative PRs & GitHub Actions CI/CD." },
  { name: "DSA", icon: <FaBrain />, glow: "#c084fc", level: "Advanced", dots: 4, desc: "Solved 200+ LeetCode challenges across trees, graphs & DP." },
];
