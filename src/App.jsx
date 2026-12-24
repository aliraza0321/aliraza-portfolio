import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import About from "./sections/About";
import Education from "./sections/Education";
import Certifications from "./sections/Certifications";
import Contact from "./sections/Contact";
import { FaArrowUp } from "react-icons/fa";
import { projects } from "./data/projects";
const CaseStudy = lazy(() => import("./sections/CaseStudy"));
function Home() { return <><Hero/><About/><Experience/><Education/><Skills/><Projects/><Certifications/><Contact/></>; }
function StudyRoute() { const slug=window.location.pathname.split("/").pop(); const project=projects.find((item)=>item.slug===slug&&item.featured); return project?<Suspense fallback={<main className="px-6 py-32 text-center">Loading case study…</main>}><CaseStudy project={project}/></Suspense>:<main className="px-6 py-32 text-center"><h1>Page not found</h1><Link className="mt-6 inline-block text-accent" to="/">Back home</Link></main>; }
function App() { const [loading,setLoading]=useState(true); useEffect(()=>{document.documentElement.classList.remove("dark");try{localStorage.removeItem("theme");}catch{} const timeout=window.setTimeout(()=>setLoading(false),550);return()=>window.clearTimeout(timeout);},[]); return <MotionConfig reducedMotion="user"><BrowserRouter><AnimateLoader active={loading}/><a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:p-3" href="#main">Skip to content</a><Navbar/><main id="main" className="pt-20"><Routes><Route path="/" element={<Home/>}/><Route path="/projects/:slug" element={<StudyRoute/>}/><Route path="*" element={<main className="px-6 py-32 text-center"><h1>Page not found</h1><Link className="mt-6 inline-block text-accent" to="/">Back home</Link></main>}/></Routes></main><Footer/><ScrollToTop/></BrowserRouter></MotionConfig>; }
function ScrollToTop() { const [visible, setVisible] = useState(false); useEffect(() => { const onScroll = () => setVisible(window.scrollY > 450); onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll); }, []); return <AnimatePresence>{visible && <motion.button type="button" aria-label="Back to top" title="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} className="fixed bottom-6 left-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-accent text-lg text-white shadow-lg shadow-accent/30 transition-transform hover:scale-110 focus-visible:outline-offset-4 md:bottom-8 md:left-8"><FaArrowUp /></motion.button>}</AnimatePresence>; }
function AnimateLoader({active}) { return <AnimatePresence>{active&&<motion.div initial={{opacity:1}} exit={{opacity:0}} transition={{duration:.25}} className="fixed inset-0 z-[70] flex items-center justify-center bg-gradient-dark" aria-label="Loading portfolio"><motion.div initial={{opacity:0,scale:.8,rotateY:-30}} animate={{opacity:1,scale:1,rotateY:0}} transition={{duration:.4}} className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-accent font-display text-2xl font-bold text-white shadow-xl shadow-accent/30">AR</motion.div></motion.div>}</AnimatePresence>; }
export default App;
