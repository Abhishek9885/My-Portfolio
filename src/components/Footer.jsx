import { FaGithub, FaEnvelope } from "react-icons/fa";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 rounded-md p-1";

export function Footer() {
  return (
    <footer className="text-center px-5 py-10 bg-slate-950 text-gray-400 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
      <p className="mb-4 font-medium tracking-wide text-sm sm:text-base">© 2026 Abhishek Singh — Built with ❤️ and React</p>
      <div className="flex justify-center gap-6">
        <a
          href="https://github.com/Abhishek9885"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className={`hover:text-cyan-400 hover:scale-110 transition-all duration-300 ${FOCUS_RING}`}
        >
          <FaGithub size={20} />
        </a>
        <a
          href="mailto:singhabhishek4964@gmail.com"
          aria-label="Send email"
          className={`hover:text-cyan-400 hover:scale-110 transition-all duration-300 ${FOCUS_RING}`}
        >
          <FaEnvelope size={20} />
        </a>
      </div>
    </footer>
  );
}
