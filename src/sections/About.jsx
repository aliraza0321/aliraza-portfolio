import { motion } from "framer-motion";
import { FaGraduationCap, FaBriefcase, FaAward, FaCode } from "react-icons/fa";

const highlights = [
  { value: "FAST Lahore", label: "BS Computer Science · 2024–2028", icon: <FaGraduationCap /> },
  { value: "AI + Full Stack", label: "Agentic AI, MERN & Python", icon: <FaBriefcase /> },
  { value: "Dean’s List", label: "Academic Excellence", icon: <FaAward /> },
  { value: "10+", label: "Projects in my portfolio", icon: <FaCode /> },
];

export default function About() {
  return <section id="about" className="relative overflow-hidden bg-white px-5 py-20 md:px-6 md:py-24">
    <div className="absolute inset-0 bg-dots opacity-25" />
    <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .4 }} className="relative mx-auto max-w-6xl">
      <div className="mb-3 inline-flex items-center gap-2"><span className="h-1 w-10 rounded-full bg-gradient-accent" /><span className="text-sm font-semibold uppercase tracking-widest text-accent">About</span></div>
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-14">
        <div>
          <h2 className="mb-6 font-display text-4xl font-bold text-ink sm:text-5xl">Who I <span className="text-gradient">Am</span></h2>
          <p className="max-w-3xl text-lg leading-relaxed text-muted">I’m a <strong className="font-semibold text-ink">Computer Science student at FAST National University, Lahore</strong> (2024–2028), focused on building useful AI and web products. My recent work includes NovaDesk, an agentic RAG assistant for HR and IT workflows; BookMind, a document Q&A and study assistant; and MediFlow, a hospital management application built as a team project.</p>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">I work across <span className="font-semibold text-accent">React and the MERN stack</span>, as well as Python, FastAPI, LangChain, and retrieval-augmented generation. During my Machine Learning Fundamentals internship at NeuroFive Solution, I explored data, trained and evaluated models, and worked on a Titanic survival prediction project. I’m continuing to grow as an engineer who can take a problem from a clear user need to a thoughtful, working application.</p>
          <a href="#contact" className="btn-shine mt-8 inline-block rounded-full bg-gradient-accent px-7 py-4 text-base font-semibold text-white shadow-lg shadow-accent/25">Let's Connect</a>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-5">{highlights.map((item, index) => <motion.div key={item.label} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ scale: 1.035 }} viewport={{ once: true }} transition={{ delay: index * .05 }} className="card-hover flex min-h-48 flex-col items-center justify-center rounded-2xl border border-accent/10 bg-white p-5 text-center shadow-md shadow-slate-900/5 sm:min-h-56 sm:p-6"><span className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-accent-soft text-2xl text-accent">{item.icon}</span><p className="mb-1 font-display text-xl font-bold text-ink sm:text-2xl">{item.value}</p><p className="text-sm text-muted sm:text-base">{item.label}</p></motion.div>)}</div>
      </div>
    </motion.div>
  </section>;
}
