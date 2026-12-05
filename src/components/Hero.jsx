import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import profile from "../assets/your-image.jpg";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-slate-950";

export function Hero({ text }) {
  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const tiltX = useSpring(0, { stiffness: 220, damping: 18 });
  const tiltY = useSpring(0, { stiffness: 220, damping: 18 });

  const handlePhotoMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(-y * 16);
    tiltY.set(x * 16);
  };

  const handlePhotoMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <section
      id="home"
      className="min-h-screen py-14 md:py-0 flex flex-col md:flex-row items-center justify-center md:justify-between gap-12 md:gap-8 px-5 sm:px-10 relative overflow-hidden"
    >
      <motion.div style={{ y: yBg }} className="absolute left-4 sm:left-20 top-24 sm:top-40 w-64 sm:w-80 h-64 sm:h-80 bg-cyan-400/20 blur-3xl rounded-full pointer-events-none" />
      <motion.div style={{ y: yBg }} className="absolute right-4 sm:right-20 bottom-16 sm:bottom-20 w-64 sm:w-80 h-64 sm:h-80 bg-purple-500/20 blur-3xl rounded-full pointer-events-none" />

      <div className="w-full md:w-1/2 z-10 text-left">
        <motion.h1
          style={{ y: yText }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl sm:text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-transparent bg-clip-text font-display tracking-tight leading-tight"
        >
          Hi I'm <br /> Full-Stack Developer
        </motion.h1>

        <motion.p
          style={{ y: yText }}
          className="mt-4 text-cyan-600 dark:text-cyan-400 text-lg sm:text-xl font-medium tracking-wide min-h-[1.75rem] leading-7 flex items-center"
          aria-live="polite"
        >
          <span>{text || "\u00A0"}</span>
          <span className="inline-block w-[2px] h-5 ml-1 bg-cyan-400 animate-pulse shrink-0" aria-hidden="true" />
        </motion.p>

        <motion.p style={{ y: yText }} className="mt-4 text-slate-600 dark:text-gray-400 max-w-md text-base sm:text-lg leading-relaxed">
          Building modern web applications and solving real-world problems.
        </motion.p>

        <motion.div style={{ y: yText }} className="mt-8 flex flex-wrap gap-3 sm:gap-4">
          <a
            href="#projects"
            className={`px-6 sm:px-8 py-3 bg-cyan-400 text-black font-semibold rounded-xl hover:scale-105 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all duration-300 ${FOCUS_RING}`}
          >
            View Projects
          </a>
          <a
            href="#about"
            className={`px-6 sm:px-8 py-3 border border-cyan-500/50 dark:border-cyan-400/50 text-slate-900 dark:text-white rounded-xl hover:bg-cyan-400/10 hover:border-cyan-400 transition-all duration-300 ${FOCUS_RING}`}
          >
            About Me
          </a>
          <a
            href="/ABhishk_Singh_General_CV.pdf"
            download="ABhishk_Singh_General_CV.pdf"
            className={`px-6 sm:px-8 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-semibold rounded-xl hover:scale-105 shadow-lg hover:shadow-cyan-400/50 transition-all duration-300 ${FOCUS_RING}`}
          >
            Download Resume
          </a>
        </motion.div>
      </div>

      <motion.div
        style={{ y: yBg }}
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="relative z-10 w-72 h-72 sm:w-80 sm:h-80 md:w-[30rem] md:h-[30rem] flex items-center justify-center shrink-0"
      >
        <div className="absolute inset-12 z-[1] rounded-full bg-cyan-400/20 blur-[90px] opacity-70" aria-hidden="true" />
        <motion.div
          onMouseMove={handlePhotoMouseMove}
          onMouseLeave={handlePhotoMouseLeave}
          whileHover={{ scale: 1.04 }}
          style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 900 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="relative z-10 rounded-full shadow-[0_0_50px_rgba(34,211,238,0.3)] cursor-pointer"
        >
          <img
            src={profile}
            className="w-56 h-64 md:w-[19rem] md:h-[22rem] object-cover object-center rounded-full shadow-[0_0_30px_rgba(34,211,238,0.25)]"
            alt="Abhishek Singh"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
