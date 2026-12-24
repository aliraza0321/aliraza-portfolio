import { lazy, Suspense } from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { MotionConfig } from "framer-motion";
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
import { projects } from "./data/projects";
const CaseStudy = lazy(() => import("./sections/CaseStudy"));
function Home() { return <><Hero/><Projects/><Skills/><Experience/><About/><Education/><Certifications/><Contact/></>; }
function StudyRoute() {
  const slug = window.location.pathname.split("/").pop();
  const project = projects.find((item) => item.slug === slug && item.featured);
  if (!project) return <main className="container-page section min-h-[70vh]"><h1>Page not found</h1><Link className="button button-primary mt-6" to="/">Back home</Link></main>;
  return <Suspense fallback={<main className="container-page section">Loading case study…</main>}><CaseStudy project={project}/></Suspense>;
}
function App() { return <MotionConfig reducedMotion="user"><BrowserRouter><div className="min-h-screen bg-bg text-ink"><a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-surface focus:p-3" href="#main">Skip to content</a><Navbar/><main id="main" className="pt-20"><Routes><Route path="/" element={<Home/>}/><Route path="/projects/:slug" element={<StudyRoute/>}/><Route path="*" element={<main className="container-page section min-h-[70vh]"><h1>Page not found</h1><Link className="button button-primary mt-6" to="/">Back home</Link></main>}/></Routes></main><Footer/></div></BrowserRouter></MotionConfig>; }
export default App;
