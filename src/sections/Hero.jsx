import { motion } from "framer-motion";
import SocialIcons from "../components/SocialIcons";
import { FaCode, FaBrain, FaRocket, FaArrowDown } from "react-icons/fa";

const floatingBadges = [
  { icon: <FaCode />, label: "React", pos: "-left-2 top-4 sm:left-0 sm:top-12", x: [0, 5, 0, -4, 0], y: [0, -8, 0, 5, 0] },
  { icon: <FaBrain />, label: "Agentic AI", pos: "-right-2 top-1/2 -translate-y-1/2 sm:right-0 sm:top-32 sm:translate-y-0", x: [0, -5, 0, 4, 0], y: [0, 4, -7, 0, 0] },
  { icon: <FaRocket />, label: "FastAPI", pos: "-bottom-2 left-0 sm:bottom-16 sm:left-3", x: [0, 4, -4, 0, 0], y: [0, -6, 0, 6, 0] },
];

export default function Hero() {
  return <section id="home" className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden bg-gradient-dark px-5 pb-16 pt-24 md:px-6">
    <div className="absolute inset-0 overflow-hidden"><div className="hero-orb absolute -left-24 -top-24 h-96 w-96 rounded-full bg-accent/25 blur-3xl"/><div className="hero-orb hero-orb-delay absolute -right-24 top-1/3 h-[28rem] w-[28rem] rounded-full bg-accent2/25 blur-3xl"/><div className="absolute inset-0 bg-grid opacity-40"/></div>
    <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}>
        <p className="mb-3 text-sm font-semibold tracking-[.18em] text-accent3">AI ENGINEER · FULL STACK DEVELOPER</p>
        <h1 className="mb-4 font-display text-5xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">Ali <span className="text-gradient">Raza</span></h1>
        <h2 className="mb-4 text-xl font-semibold text-white sm:text-2xl">AI Engineer &amp; Full Stack Developer</h2>
        <p className="mb-5 max-w-xl text-lg leading-relaxed text-white/80">I build RAG and agentic AI applications with Python and LangChain, and web applications with React and FastAPI.</p>
        <p className="mb-7 text-base font-medium text-accent3">Open to AI and full stack internships and junior roles · Lahore, Pakistan</p>
        <div className="flex flex-wrap items-center gap-3"><motion.a href="#projects" whileHover={{ scale: 1.04 }} whileTap={{ scale: .97 }} className="btn-shine rounded-xl bg-gradient-accent px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-accent/25">View projects</motion.a><a href="/ALI-RAZA-CV.pdf" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/30 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:border-accent3 hover:bg-white/10">View CV</a><a href="#contact" className="rounded-xl border border-white/30 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:border-accent3 hover:bg-white/10">Contact me</a></div>
        <div className="mt-6"><SocialIcons className="text-white/80 [&_a]:text-white/80 [&_a:hover]:text-accent3"/></div>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .6, delay: .1 }} className="relative flex items-center justify-center lg:justify-end">
          <motion.div whileHover={{ rotateY: 6, rotateX: -4, scale: 1.025 }} transition={{ type: "spring", stiffness: 160, damping: 18 }} className="relative mx-auto flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80 lg:mr-14 lg:h-[26rem] lg:w-[26rem]" style={{ perspective: 900, transformStyle: "preserve-3d" }}>
          <motion.div animate={{ rotateZ: 360 }} transition={{ duration: 48, repeat: Infinity, ease: "linear" }} className="absolute inset-1 rounded-full border border-accent3/50" style={{ transform: "rotateX(68deg) scale(1.16)" }}/><motion.div animate={{ rotateZ: -360 }} transition={{ duration: 64, repeat: Infinity, ease: "linear" }} className="absolute inset-4 rounded-full border border-accent2/50" style={{ transform: "rotateY(68deg) scale(1.1)" }}/><div className="absolute -inset-5 rounded-full bg-gradient-accent opacity-35 blur-2xl"/><motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="relative h-full w-full overflow-hidden rounded-full border-4 border-white/30 shadow-2xl"><img src="/mypic.jpeg" width="416" height="416" alt="Ali Raza" className="h-full w-full object-cover"/></motion.div>
          {floatingBadges.map((badge, index) => <motion.div key={badge.label} initial={{ opacity: 0 }} animate={{ opacity: 1, x: badge.x, y: badge.y }} transition={{ opacity: { delay: .25 + index * .12 }, x: { duration: 5 + index, repeat: Infinity, ease: "easeInOut", delay: index * .25 }, y: { duration: 4 + index, repeat: Infinity, ease: "easeInOut", delay: index * .25 } }} className={`absolute z-10 flex items-center gap-2 rounded-2xl border border-white/30 bg-slate-950/80 px-3 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur sm:px-4 sm:py-2.5 sm:text-sm ${badge.pos}`}><span className="text-accent3">{badge.icon}</span>{badge.label}</motion.div>)}
        </motion.div>
      </motion.div>
    </div>
    <motion.a href="#about" aria-label="Scroll to About" className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce-down text-white/65 transition-colors hover:text-white" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}><FaArrowDown className="text-2xl"/></motion.a>
  </section>;
}
