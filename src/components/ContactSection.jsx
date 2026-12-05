import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaEnvelope, FaLinkedin, FaPhoneAlt } from "react-icons/fa";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900";

export function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");
  const [focused, setFocused] = useState("");

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setStatus("sending");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "99197062-b1e6-4784-b8a7-5a561028434a",
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `New Portfolio Message from ${formData.name}`,
        }),
      });

      if (response.ok) {
        setStatus("sent");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("idle");
        alert("Something went wrong. Please try again.");
      }
    } catch {
      setStatus("idle");
      alert("Failed to send message. Please check your internet connection.");
    }
  };

  const inputBase = {
    width: "100%",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(56,189,248,0.22)",
    borderRadius: "12px",
    padding: "14px 18px",
    color: "#e0eaff",
    fontSize: "14px",
    outline: "none",
    transition: "border-color 0.3s, box-shadow 0.3s",
    fontFamily: "inherit",
  };
  const focusedStyle = { borderColor: "rgba(56,189,248,0.75)", boxShadow: "0 0 0 3px rgba(56,189,248,0.14)" };
  const getStyle = (name) => ({ ...inputBase, ...(focused === name ? focusedStyle : {}) });

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="px-5 sm:px-10 py-20 relative overflow-hidden"
    >
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[500px] h-[200px] bg-cyan-400/10 blur-3xl pointer-events-none" />
      <div style={{ position: "absolute", bottom: -60, left: "10%", width: 220, height: 220, borderRadius: "50%", background: "rgba(129,140,248,0.06)", filter: "blur(60px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "30%", right: "5%", width: 180, height: 180, borderRadius: "50%", background: "rgba(56,189,248,0.05)", filter: "blur(50px)", pointerEvents: "none" }} />

      <div className="text-center mb-12 sm:mb-14 relative z-10">
        <p className="font-mono text-[11px] tracking-[3.5px] uppercase text-cyan-500 dark:text-[#38bdf8] mb-3">// let&apos;s talk</p>
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white" style={{ textShadow: "0 0 40px rgba(56,189,248,0.35), 0 0 80px rgba(56,189,248,0.15)" }}>
          Get In Touch
        </h2>
        <p className="text-slate-600 dark:text-gray-400 mt-4 max-w-md mx-auto text-sm">
          Have a project in mind, want to collaborate, or just say hi? My inbox is always open.
        </p>
      </div>

      <div className="relative z-10 max-w-[640px] mx-auto bg-slate-900/95 dark:bg-white/[0.02] border border-cyan-500/20 dark:border-cyan-400/15 rounded-3xl p-6 sm:p-10 backdrop-blur-xl shadow-[0_0_60px_rgba(56,189,248,0.06)]">
        <div style={{ position: "absolute", top: 0, left: "10%", right: "10%", height: 2, background: "linear-gradient(90deg, transparent, #38bdf8, #818cf8, transparent)", borderRadius: 99 }} />

        {status === "sent" ? (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10">
            <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(56,189,248,0.1)", border: "2px solid #38bdf8", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: 28, color: "#38bdf8" }}>✓</div>
            <h3 className="text-xl font-semibold text-cyan-400 mb-2">Message Sent!</h3>
            <p className="text-gray-400 text-sm">Thanks for reaching out — I&apos;ll get back to you soon.</p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className={`mt-6 px-6 py-2 border border-cyan-400 text-cyan-400 rounded-lg hover:bg-cyan-400 hover:text-black transition text-sm ${FOCUS_RING}`}
            >
              Send Another
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="text-[11px] text-[#7ca0bf] tracking-[1.5px] uppercase font-mono block mb-2">
                  Name
                </label>
                <input id="contact-name" type="text" name="name" placeholder="Your name" value={formData.name} onChange={handleChange} onFocus={() => setFocused("name")} onBlur={() => setFocused("")} style={getStyle("name")} required />
              </div>
              <div>
                <label htmlFor="contact-email" className="text-[11px] text-[#7ca0bf] tracking-[1.5px] uppercase font-mono block mb-2">
                  Email
                </label>
                <input id="contact-email" type="email" name="email" placeholder="your@email.com" value={formData.email} onChange={handleChange} onFocus={() => setFocused("email")} onBlur={() => setFocused("")} style={getStyle("email")} required />
              </div>
            </div>
            <div>
              <label htmlFor="contact-message" className="text-[11px] text-[#7ca0bf] tracking-[1.5px] uppercase font-mono block mb-2">
                Message
              </label>
              <textarea id="contact-message" name="message" placeholder="Tell me about your project or just say hi..." rows={5} value={formData.message} onChange={handleChange} onFocus={() => setFocused("message")} onBlur={() => setFocused("")} style={{ ...getStyle("message"), resize: "vertical", minHeight: 130 }} required />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={status === "sending"}
              className={`w-full py-3.5 rounded-xl font-semibold text-[15px] tracking-[0.5px] transition-all duration-300 ${FOCUS_RING}`}
              style={{
                background: status === "sending" ? "rgba(56,189,248,0.3)" : "linear-gradient(90deg,#22d3ee,#3b82f6)",
                border: "none",
                color: status === "sending" ? "#a0bdd4" : "#000",
                cursor: status === "sending" ? "not-allowed" : "pointer",
                boxShadow: status === "sending" ? "none" : "0 0 20px rgba(56,189,248,0.3)",
              }}
            >
              {status === "sending" ? "Sending Message..." : "Send Message →"}
            </motion.button>
            <div className="flex justify-center gap-4 sm:gap-6 pt-1 flex-wrap">
              {[
                { href: "mailto:singhabhishek4964@gmail.com", icon: <FaEnvelope />, label: "singhabhishek4964@gmail.com" },
                { href: "tel:+916386682654", icon: <FaPhoneAlt />, label: "+91 6386682654" },
                { href: "https://www.linkedin.com/in/abhishek-singh63", icon: <FaLinkedin />, label: "LinkedIn" },
                { href: "https://github.com/Abhishek9885", icon: <FaGithub />, label: "GitHub" },
              ].map((l, i) => (
                <a
                  key={i}
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={`text-xs text-[#7ca0bf] hover:text-cyan-400 flex items-center gap-1.5 rounded-md px-1.5 py-1 transition-colors ${FOCUS_RING}`}
                >
                  {l.icon} {l.label}
                </a>
              ))}
            </div>
          </form>
        )}
      </div>
    </motion.section>
  );
}
