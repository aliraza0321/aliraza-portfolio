import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

const links = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Education", href: "/#education" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Certifications", href: "/#certifications" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const handleSectionClick = (event, href) => {
    setOpen(false);
    const sectionId = href.split("#")[1];
    if (!sectionId || window.location.pathname !== "/") return;

    const section = document.getElementById(sectionId);
    if (!section) return;

    event.preventDefault();
    window.history.replaceState(null, "", `/#${sectionId}`);
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("scroll", onScroll);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return <header className={`fixed left-0 top-0 z-50 w-full border-b border-accent/10 bg-white/90 backdrop-blur-xl transition-shadow duration-300 ${scrolled ? "shadow-lg shadow-slate-900/10" : ""}`}>
    <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-6">
      <a href="/#home" className="flex items-center gap-2.5" aria-label="Ali Raza home"><span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-accent font-display text-lg font-bold text-white shadow-md shadow-accent/20">AR</span><span className="font-display text-xl font-bold text-ink">Ali <span className="text-gradient">Raza</span></span></a>
      <ul className="hidden items-center gap-1 text-sm font-semibold min-[1100px]:flex">{links.map((link) => <li key={link.label}><a className="rounded-lg px-2.5 py-3 text-ink/70 transition-colors hover:bg-accent/5 hover:text-accent" href={link.href} onClick={(event) => handleSectionClick(event, link.href)}>{link.label}</a></li>)}<li><a href="/ALI-RAZA-CV.pdf" download className="ml-2 inline-flex min-h-11 items-center rounded-xl bg-gradient-accent px-4 font-semibold text-white shadow-md shadow-accent/20">Download CV</a></li></ul>
      <div className="flex min-[1100px]:hidden"><a href="/ALI-RAZA-CV.pdf" download className="mr-2 hidden min-h-11 items-center rounded-xl bg-gradient-accent px-4 text-sm font-semibold text-white sm:inline-flex">Download CV</a><button className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/20 text-ink" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <FaTimes /> : <FaBars />}</button></div>
    </nav>
    <AnimatePresence>{open && <motion.ul initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: .2 }} className="overflow-hidden border-t border-accent/10 bg-white px-5 pb-4 min-[1100px]:hidden">{links.map((link) => <li key={link.label} className="border-b border-ink/5"><a href={link.href} onClick={(event) => handleSectionClick(event, link.href)} className="flex min-h-12 items-center px-2 text-sm font-semibold text-ink/80 hover:text-accent">{link.label}</a></li>)}<li><a href="/ALI-RAZA-CV.pdf" download onClick={() => setOpen(false)} className="mt-3 inline-flex min-h-11 items-center rounded-xl bg-gradient-accent px-4 font-semibold text-white">Download CV</a></li></motion.ul>}</AnimatePresence>
  </header>;
}
