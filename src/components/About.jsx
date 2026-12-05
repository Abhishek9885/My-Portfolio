import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaGraduationCap } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { education } from "../data";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-slate-950";

export function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      className="px-5 sm:px-10 py-20 sm:py-24 text-center max-w-5xl mx-auto relative"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[300px] bg-cyan-400/5 blur-[120px] rounded-full pointer-events-none" />

      <h2 className="text-3xl sm:text-4xl font-display font-bold mb-8 text-slate-900 dark:text-white relative z-10">
        About Me
      </h2>
      <p className="text-slate-700 dark:text-gray-300/90 mb-10 text-base sm:text-lg leading-relaxed max-w-4xl mx-auto relative z-10">
        I am a Computer Science and Engineering undergraduate at Lovely Professional University (CGPA: 7.20), passionate about building full-stack web applications, applied AI systems, and solving algorithmic problems. With strong foundations in C, C++, Python, JavaScript, and TypeScript, I build scalable products using Next.js, React, Node.js, Express, FastAPI, PostgreSQL, Prisma ORM, and LangGraph/RAG pipelines.
        <br /><br />
        I have solved 200+ DSA problems on LeetCode, secured a Top 10 rank among 100+ teams in a competitive hackathon, and enjoy continuous learning across software engineering, AI, and system design.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 text-left relative z-10">
        {education.map((edu, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-cyan-500/25 dark:border-cyan-400/20 bg-slate-900/90 dark:bg-slate-900/60 p-5 backdrop-blur-sm hover:border-cyan-400/45 transition-colors shadow-lg"
          >
            <div className="flex items-center justify-between text-xs text-cyan-300 font-semibold uppercase tracking-wider mb-2">
              <span className="inline-flex items-center gap-1.5">
                <FaGraduationCap className="text-cyan-400" />
                {edu.period}
              </span>
              <span className="text-emerald-300">{edu.score}</span>
            </div>
            <h3 className="text-white font-display font-semibold text-base">{edu.institution}</h3>
            <p className="text-gray-300 text-sm mt-1">{edu.degree}</p>
            <p className="text-gray-400 text-xs mt-1">{edu.location}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-3 sm:gap-5 relative z-10">
        {[
          { icon: <FaGithub />, text: "GitHub", href: "https://github.com/Abhishek9885" },
          { icon: <FaLinkedin />, text: "LinkedIn", href: "https://www.linkedin.com/in/abhishek-singh63" },
          { icon: <SiLeetcode />, text: "LeetCode", href: "https://leetcode.com/u/Abhishek_9415/" },
          { icon: <FaEnvelope />, text: "Email", href: "mailto:singhabhishek4964@gmail.com" }
        ].map((link, idx) => (
          <a
            key={idx}
            href={link.href}
            target={link.href.startsWith("http") ? "_blank" : undefined}
            rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className={`flex items-center gap-2 px-5 sm:px-6 py-3 rounded-xl border border-cyan-500/35 dark:border-cyan-400/30 bg-slate-900 text-white dark:bg-slate-900/60 hover:bg-cyan-400 hover:text-black hover:border-cyan-400 transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] backdrop-blur-sm font-medium ${FOCUS_RING}`}
          >
            {link.icon} {link.text}
          </a>
        ))}
      </div>
    </motion.section>
  );
}
