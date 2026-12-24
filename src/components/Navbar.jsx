import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaMoon, FaSun, FaTimes } from "react-icons/fa";
const links = ["Projects", "Skills", "Experience", "About", "Contact"];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  useEffect(() => { const onKey = (event) => { if (event.key === "Escape") setOpen(false); }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, []);
  function toggleTheme() { const next = !dark; setDark(next); document.documentElement.classList.toggle("dark", next); try { localStorage.setItem("theme", next ? "dark" : "light"); } catch { /* storage may be unavailable */ } }
  const navLinks = links.map((label) => <a key={label} onClick={() => setOpen(false)} className="flex min-h-11 items-center rounded-lg px-3 text-sm text-muted hover:bg-bg hover:text-accent" href={`/#${label.toLowerCase()}`}>{label}</a>);
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-surface"><nav aria-label="Main navigation" className="container-page flex min-h-20 items-center justify-between gap-3"><Link to="/" className="font-display font-bold">Ali Raza</Link><div className="hidden min-[900px]:flex min-[900px]:items-center">{navLinks}<a className="button button-secondary ml-2" href="/ALI-RAZA-CV.pdf" download>Download CV</a><button className="button ml-2 border border-border" onClick={toggleTheme} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>{dark ? <FaSun/> : <FaMoon/>}</button></div><div className="flex min-[900px]:hidden"><button className="button border border-border" onClick={toggleTheme} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>{dark ? <FaSun/> : <FaMoon/>}</button><button className="button ml-2 border border-border" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <FaTimes/> : <FaBars/>}</button></div></nav>{open && <div className="border-t border-border bg-surface px-5 pb-4 min-[900px]:hidden">{navLinks}<a className="button button-secondary mt-2 w-full" onClick={() => setOpen(false)} href="/ALI-RAZA-CV.pdf" download>Download CV</a></div>}</header>;
}
