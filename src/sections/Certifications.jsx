import { motion } from "framer-motion";
import { FaCertificate } from "react-icons/fa";
import { certifications } from "../data/certifications";

export default function Certifications() {
  return <section id="certifications" className="relative overflow-hidden bg-gradient-dark px-5 py-20 md:px-6 md:py-24">
    <div className="absolute inset-0 bg-grid opacity-20"/><div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-accent3/10 blur-3xl"/>
    <div className="relative mx-auto max-w-6xl"><div className="mb-3 inline-flex items-center gap-2"><span className="h-1 w-10 rounded-full bg-gradient-accent"/><span className="text-sm font-semibold uppercase tracking-widest text-accent3">Certifications</span></div><h2 className="mb-10 font-display text-3xl font-bold text-white sm:text-4xl">Credentials &amp; <span className="text-gradient">Learning</span></h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{certifications.map((cert,index)=><motion.article key={cert.title} initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} whileHover={{scale:1.04}} viewport={{once:true}} transition={{duration:.35,delay:(index%3)*.07}} className="card-hover rounded-2xl border border-accent/20 bg-gradient-accent-soft p-6 shadow-lg shadow-black/10"><div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-accent text-white"><FaCertificate/></div><h3 className="mb-2 font-display text-lg font-semibold leading-snug text-white">{cert.title}</h3><p className="text-base text-slate-300">{cert.issuer}</p>{cert.verify&&<a href={cert.verify} className="mt-3 inline-block text-base font-semibold text-[#AFC0FF] hover:text-white hover:underline" target="_blank" rel="noreferrer">Verify certificate ↗</a>}</motion.article>)}</div>
    </div>
  </section>;
}
