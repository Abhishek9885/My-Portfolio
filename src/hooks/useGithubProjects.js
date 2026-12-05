import { useState, useEffect } from "react";

const DEMO_URLS = {
  "Todo-App-MERN": "https://todo-app-mern-liart.vercel.app/",
  "first-contributions": null,
  "ai-hygiene-system": null,
  "college-discovery": "https://college-discovery-taupe-xi.vercel.app/",
  "cartiq-backend": "https://cartiq-backend.onrender.com/",
  "cartiq-frontend": "https://cartiq-frontend.vercel.app/",
  "My-Portfolio": "https://my-portfolio-abhishek-85.vercel.app/",
  "Plan-AI": "https://plan-ai-tan.vercel.app/",
  "ResumeAI": "https://resumeai-sck8.onrender.com/",
  "Digital-Wishlist-Platform": "https://digital-wishlist-platform.onrender.com/dashboard.html",
};

const CV_DESCRIPTIONS = {
  mailpilot:
    "AI email assistant that syncs Gmail threads, drafts cited replies, and handles approval-gated calendar actions. Built with Next.js 16, Express 5, FastAPI, LangGraph, RAG (pgvector), Redis/BullMQ, and Google OIDC.",
  "college-discovery":
    "College discovery platform helping students search, filter, and compare 50+ institutions across 28+ states. Built with Next.js 16, React 19, TypeScript, PostgreSQL, Prisma ORM, NextAuth v5, and Tailwind CSS.",
  resumeai:
    "AI resume analyzer and builder that turns GitHub repositories and PDF/DOCX resumes into ATS-optimized content. Built with Node.js, Express.js, Google Gemini AI, and GitHub REST APIs.",
};

const CATEGORY_OVERRIDES = {
  "My-Portfolio": "Frontend",
  "cartiq-backend": "Backend",
};

const FALLBACK_PROJECTS = [
  {
    name: "Mailpilot AI",
    subtitle: "AI Email & Calendar Assistant",
    description: CV_DESCRIPTIONS.mailpilot,
    html_url: "https://github.com/Abhishek9885",
    full_name: "Abhishek9885/Mailpilot-AI",
    category: "Full Stack",
    demo: null,
  },
  {
    name: "college-discovery",
    subtitle: "CampusConnect Platform",
    description: CV_DESCRIPTIONS["college-discovery"],
    html_url: "https://github.com/Abhishek9885/college-discovery",
    full_name: "Abhishek9885/college-discovery",
    category: "Full Stack",
    demo: "https://college-discovery-taupe-xi.vercel.app/",
  },
  {
    name: "ResumeAI",
    subtitle: "ATS Resume Analyzer",
    description: CV_DESCRIPTIONS.resumeai,
    html_url: "https://github.com/Abhishek9885/ResumeAI",
    full_name: "Abhishek9885/ResumeAI",
    category: "Full Stack",
    demo: "https://resumeai-sck8.onrender.com/",
  },
  {
    name: "Plan-AI",
    description: "AI task manager that organizes and prioritizes to-do lists using natural language processing.",
    html_url: "https://github.com/Abhishek9885/Plan-AI",
    full_name: "Abhishek9885/Plan-AI",
    category: "Full Stack",
    demo: "https://plan-ai-tan.vercel.app/",
  },
  {
    name: "cartiq-frontend",
    description: "Shopping assistant storefront delivering personalized product recommendations and price comparisons.",
    html_url: "https://github.com/Abhishek9885/cartiq-frontend",
    full_name: "Abhishek9885/cartiq-frontend",
    category: "Full Stack",
    demo: "https://cartiq-frontend.vercel.app/",
  },
  {
    name: "cartiq-backend",
    description: "Backend service for CartIQ powering product recommendations and price comparison APIs.",
    html_url: "https://github.com/Abhishek9885/cartiq-backend",
    full_name: "Abhishek9885/cartiq-backend",
    category: "Backend",
    demo: "https://cartiq-backend.onrender.com/",
  },
  {
    name: "Digital-Wishlist-Platform",
    description: "E-commerce wishlist platform for creating and sharing personalized product lists with friends and family.",
    html_url: "https://github.com/Abhishek9885/Digital-Wishlist-Platform",
    full_name: "Abhishek9885/Digital-Wishlist-Platform",
    category: "Full Stack",
    demo: "https://digital-wishlist-platform.onrender.com/dashboard.html",
  },
  {
    name: "ai-hygiene-system",
    description: "Skin condition analysis and cleanliness detection app built with Google Gemini AI.",
    html_url: "https://github.com/Abhishek9885/ai-hygiene-system",
    full_name: "Abhishek9885/ai-hygiene-system",
    category: "Full Stack",
    demo: null,
  },
  {
    name: "Todo-App-MERN",
    description: "Task management web app for tracking daily to-dos using MongoDB, Express, React, and Node.js.",
    html_url: "https://github.com/Abhishek9885/Todo-App-MERN",
    full_name: "Abhishek9885/Todo-App-MERN",
    category: "Full Stack",
    demo: "https://todo-app-mern-liart.vercel.app/",
  },
  {
    name: "My-Portfolio",
    description: "Personal developer portfolio showcasing projects, skills, and certificates with React, Tailwind CSS, and Framer Motion.",
    html_url: "https://github.com/Abhishek9885/My-Portfolio/",
    full_name: "Abhishek9885/My-Portfolio",
    category: "Frontend",
    demo: "https://my-portfolio-abhishek-85.vercel.app/",
  },
];

export function useGithubProjects(username) {
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);

  useEffect(() => {
    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=12`)
      .then((res) => res.json())
      .then((data) => {
        if (!Array.isArray(data)) {
          setProjects(FALLBACK_PROJECTS);
          return;
        }

        const mapped = data.slice(0, 12).map((p) => {
          const lower = p.name.toLowerCase();
          const cvDesc = Object.entries(CV_DESCRIPTIONS).find(([k]) => lower.includes(k))?.[1];
          return {
            ...p,
            description: cvDesc || p.description,
            category: CATEGORY_OVERRIDES[p.name] || "Full Stack",
            demo: (p.homepage && p.homepage.trim()) || DEMO_URLS[p.name] || null,
          };
        });

        const hasMailpilot = mapped.some((p) => p.name.toLowerCase().includes("mailpilot"));
        if (!hasMailpilot) {
          mapped.unshift(FALLBACK_PROJECTS[0]);
        }

        setProjects(mapped.slice(0, 12));
      })
      .catch(() => setProjects(FALLBACK_PROJECTS));
  }, [username]);

  return projects;
}
