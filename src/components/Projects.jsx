import { useState } from "react";
import { motion } from "framer-motion";
import { FiExternalLink, FiGithub, FiLayers } from "react-icons/fi";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-slate-950";

export function ProjectPreview({ project, isModal = false, enable3D = false }) {
  const [imgStatus, setImgStatus] = useState("loading");
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovered: false });

  const imageUrl =
    project.previewImage ||
    (project.full_name ? `https://opengraph.githubassets.com/1/${project.full_name}` : null);

  const canTilt3D = () => {
    if (!enable3D || typeof window === "undefined") return false;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return finePointer && !reducedMotion;
  };

  const handlePointerMove = (e) => {
    if (!canTilt3D()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = Math.max(-3, Math.min(3, -ny * 6));
    const ry = Math.max(-3, Math.min(3, nx * 6));
    setTilt({ rx, ry, hovered: true });
  };

  const handlePointerLeave = () => {
    if (!enable3D) return;
    setTilt({ rx: 0, ry: 0, hovered: false });
  };

  const frameTransform =
    enable3D && tilt.hovered
      ? `perspective(800px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`
      : enable3D
        ? "perspective(800px) rotateX(0deg) rotateY(0deg)"
        : undefined;

  return (
    <div
      onMouseMove={enable3D ? handlePointerMove : undefined}
      onMouseLeave={enable3D ? handlePointerLeave : undefined}
      style={{
        transform: frameTransform,
        transition: enable3D
          ? "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 280ms ease, border-color 280ms ease"
          : undefined,
        boxShadow:
          enable3D && tilt.hovered
            ? "0 16px 32px rgba(2, 6, 23, 0.55), 0 0 22px rgba(34, 211, 238, 0.16)"
            : undefined,
      }}
      className={`relative overflow-hidden rounded-xl border bg-slate-950/90 ${
        isModal ? "h-52 sm:h-64 mb-6" : "h-48 mb-5"
      } ${
        enable3D && tilt.hovered
          ? "border-cyan-300/45 ring-1 ring-inset ring-cyan-300/20"
          : "border-cyan-400/15"
      }`}
    >
      {/* Intentional fallback shown until loaded or if preview image is unavailable */}
      <div
        className={`absolute inset-0 flex flex-col justify-between p-4 bg-[radial-gradient(circle_at_20%_15%,rgba(34,211,238,0.16),transparent_55%),radial-gradient(circle_at_85%_85%,rgba(59,130,246,0.14),transparent_55%),linear-gradient(135deg,#071121_0%,#0b172a_100%)] transition-opacity duration-300 ${
          imgStatus === "loaded" ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(56,189,248,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.14) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
            <FiLayers size={11} />
            {project.category || "Project"}
          </span>
          <span className="h-2 w-2 rounded-full bg-cyan-400/70 shadow-[0_0_8px_rgba(34,211,238,0.7)]" />
        </div>
        <div className="relative z-10 text-left">
          <p className="font-display text-lg sm:text-xl font-bold text-white tracking-tight truncate">
            {project.name}
          </p>
          <p className="text-xs text-cyan-200/75 mt-1 truncate">
            {project.subtitle || "Full-Stack Software Engineering"}
          </p>
        </div>
        <div className="relative z-10 flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-slate-400">
          <span className="h-[1px] w-6 bg-cyan-400/40" />
          <span>{project.full_name || "Abhishek9885"}</span>
        </div>
      </div>

      {imageUrl && imgStatus !== "error" && (
        <img
          src={imageUrl}
          onLoad={() => setImgStatus("loaded")}
          onError={() => setImgStatus("error")}
          className={`relative z-10 w-full h-full object-contain rounded-xl transition-all duration-500 ${
            imgStatus === "loaded" ? "opacity-100" : "opacity-0"
          } ${!enable3D && !isModal ? "group-hover:scale-[1.02]" : ""}`}
          alt={`${project.name} preview`}
          loading="lazy"
        />
      )}
    </div>
  );
}

export function Projects({ projects, setSelectedProject }) {
  const [filter, setFilter] = useState("All");

  const filteredProjects =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      className="px-5 sm:px-10 py-20 sm:py-24"
    >
      <h2 className="text-3xl sm:text-4xl text-center mb-10 sm:mb-12 font-display font-bold text-slate-900 dark:text-white drop-shadow-[0_0_20px_rgba(56,189,248,0.3)]">
        Featured Projects
      </h2>

      <div className="flex justify-center flex-wrap gap-2.5 sm:gap-4 mb-10 sm:mb-12">
        {["All", "Frontend", "Backend", "Full Stack"].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-4 sm:px-6 py-2 rounded-xl border text-sm font-medium transition-all duration-300 ${FOCUS_RING} ${
              filter === cat
                ? "bg-cyan-400 text-black border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.45)]"
                : "border-cyan-500/40 dark:border-cyan-400/30 text-cyan-700 dark:text-cyan-400 hover:bg-cyan-400/10 hover:border-cyan-400/60"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto">
        {filteredProjects.map((p, i) => {
          const isMailpilot = p.name.toLowerCase().includes("mailpilot");

          return (
            <motion.div
              key={p.name || i}
              role="button"
              tabIndex={0}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i * 0.08, 0.4) }}
              whileHover={isMailpilot ? undefined : { y: -8, transition: { duration: 0.25 } }}
              onClick={() => setSelectedProject(p)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedProject(p);
                }
              }}
              className={`group cursor-pointer bg-slate-900/90 dark:bg-slate-900/65 backdrop-blur-xl p-5 rounded-2xl border border-slate-800/80 dark:border-white/10 shadow-xl hover:shadow-[0_18px_45px_rgba(34,211,238,0.18)] hover:border-cyan-400/40 transition-all duration-300 flex flex-col h-full text-left ${FOCUS_RING}`}
            >
              <ProjectPreview project={p} enable3D={isMailpilot} />

              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                {p.name}
              </h3>
              <p className="text-gray-300 dark:text-gray-400 text-sm leading-relaxed mb-6 flex-grow line-clamp-4">
                {p.description || "View details on GitHub."}
              </p>

              <div className="flex items-center justify-between mt-auto">
                <span className="text-xs font-semibold bg-cyan-400/10 text-cyan-300 dark:text-cyan-400 px-3 py-1.5 rounded-full border border-cyan-400/25">
                  {p.category}
                </span>

                <div className="flex gap-3">
                  <a
                    href={p.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`p-2 bg-white/5 text-gray-200 rounded-full border border-transparent hover:border-cyan-400/40 hover:bg-white/10 hover:text-cyan-400 transition-colors ${FOCUS_RING}`}
                    aria-label={`View ${p.name} Source Code`}
                  >
                    <FiGithub size={18} />
                  </a>
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={`p-2 bg-cyan-400/10 text-cyan-400 rounded-full border border-cyan-400/20 hover:bg-cyan-400 hover:text-black transition-colors ${FOCUS_RING}`}
                      aria-label={`View ${p.name} Live Demo`}
                    >
                      <FiExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
