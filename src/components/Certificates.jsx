import { motion } from "framer-motion";
import { FaCertificate } from "react-icons/fa";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-slate-950";

export function Certificates({ certificates, setSelectedCert }) {
  return (
    <section id="certificates" className="px-5 sm:px-10 py-20 sm:py-24 text-center bg-slate-900/5 dark:bg-slate-900/20 border-y border-slate-200 dark:border-white/5">
      <h2 className="text-3xl sm:text-4xl font-display font-bold mb-12 sm:mb-16 text-slate-900 dark:text-white drop-shadow-[0_0_20px_rgba(56,189,248,0.3)]">
        Certificates
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
        {certificates.map((c, i) => (
          <motion.div
            key={c.title || i}
            role={c.img ? "button" : undefined}
            tabIndex={c.img ? 0 : undefined}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: Math.min(i * 0.06, 0.35) }}
            whileHover={{ y: -8, scale: 1.02 }}
            className={`group bg-slate-900/90 dark:bg-slate-800/80 p-3 rounded-2xl shadow-xl hover:shadow-[0_15px_30px_rgba(34,211,238,0.2)] border border-slate-800/80 dark:border-white/10 hover:border-cyan-400/35 transition-all duration-300 ${
              c.img ? `cursor-pointer ${FOCUS_RING}` : ""
            }`}
            onClick={() => c.img && setSelectedCert(c)}
            onKeyDown={(e) => {
              if (c.img && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                setSelectedCert(c);
              }
            }}
          >
            {c.img ? (
              <div className="relative overflow-hidden rounded-xl mb-4 bg-slate-950/60">
                <img
                  src={c.img}
                  className="object-cover h-56 w-full rounded-xl group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  alt={c.title}
                />
                <div className="absolute inset-0 bg-cyan-400/0 group-hover:bg-cyan-400/10 transition-colors duration-300" />
              </div>
            ) : (
              <div className="relative overflow-hidden rounded-xl mb-4 h-56 w-full bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-950/60 border border-cyan-400/20 flex flex-col items-center justify-center p-6">
                <FaCertificate className="text-4xl text-cyan-400 mb-3 drop-shadow-[0_0_12px_rgba(34,211,238,0.5)]" />
                {c.issuer && (
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">{c.issuer}</span>
                )}
                {c.date && (
                  <span className="mt-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-xs text-gray-300">{c.date}</span>
                )}
              </div>
            )}
            <p className="font-semibold text-lg text-white mb-1 group-hover:text-cyan-400 transition-colors">{c.title}</p>
            <span className="text-cyan-400/80 text-sm font-medium tracking-wide">
              {c.img ? "Click to view" : `${c.issuer || "Verified"}${c.date ? ` • ${c.date}` : ""}`}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
