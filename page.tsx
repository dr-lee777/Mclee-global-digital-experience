"use client";
import { motion } from "motion/react";
import { ArrowUpRight, Layers3, ShieldCheck, Sparkles } from "lucide-react";
const pillars=[
 {icon:Layers3,title:"One foundation",text:"A shared design system and engineering standard for distinct McLee products."},
 {icon:Sparkles,title:"Purposeful experiences",text:"Responsive interfaces, thoughtful motion and 3D only where they add real value."},
 {icon:ShieldCheck,title:"Protected operations",text:"An isolated staging environment, with existing products and workflows left untouched."}
];
export default function Home(){
 return <main className="min-h-screen overflow-hidden">
  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_15%,rgba(198,161,91,0.16),transparent_38%)]"/>
  <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-7">
   <div className="text-sm font-semibold tracking-[0.28em] text-mclee-platinum">MCLEE GLOBAL</div>
   <span className="rounded-full border border-white/15 px-4 py-2 text-xs tracking-widest text-white/60">EXPERIENCE ENGINE · STAGING</span>
  </nav>
  <section className="relative mx-auto grid min-h-[68vh] max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.2fr_0.8fr]">
   <div>
    <motion.p initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} className="mb-6 text-xs font-semibold tracking-[0.35em] text-mclee-gold">INTELLIGENCE · TECHNOLOGY · SERVICE</motion.p>
    <motion.h1 initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:0.7}} className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">One digital standard.<br/><span className="text-mclee-gold">Many powerful experiences.</span></motion.h1>
    <p className="mt-8 max-w-2xl text-lg leading-8 text-white/65">The shared technology and design foundation for the McLee Global ecosystem—built to be elegant, accessible, responsive and ready to scale.</p>
    <a href="#foundation" className="mt-10 inline-flex items-center gap-3 rounded-full bg-mclee-gold px-6 py-3 font-semibold text-mclee-navy transition hover:-translate-y-0.5">Explore the foundation <ArrowUpRight size={18}/></a>
   </div>
   <motion.div initial={{opacity:0,scale:0.94}} animate={{opacity:1,scale:1}} transition={{duration:0.8}} className="relative mx-auto aspect-square w-full max-w-md">
    <div className="absolute inset-8 rotate-45 rounded-[2.5rem] border border-mclee-gold/40"/><div className="absolute inset-16 -rotate-12 rounded-[2rem] border border-white/20"/>
    <div className="absolute inset-0 grid place-items-center"><div className="text-center"><div className="text-8xl font-light tracking-tighter text-mclee-gold">M/G</div><div className="mt-3 text-xs tracking-[0.4em] text-white/50">CONNECTED BY DESIGN</div></div></div>
   </motion.div>
  </section>
  <section id="foundation" className="relative mx-auto max-w-7xl px-6 pb-24">
   <div className="mb-10 border-t border-white/10 pt-8"><p className="text-xs tracking-[0.3em] text-mclee-gold">THE FOUNDATION</p><h2 className="mt-3 text-3xl font-semibold">Designed as an ecosystem.</h2></div>
   <div className="grid gap-5 md:grid-cols-3">{pillars.map(({icon:Icon,title,text},i)=><motion.article key={title} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.12}} className="rounded-2xl border border-white/10 bg-white/[0.035] p-7"><Icon className="mb-6 text-mclee-gold" size={26}/><h3 className="text-xl font-semibold">{title}</h3><p className="mt-3 leading-7 text-white/55">{text}</p></motion.article>)}</div>
  </section>
  <footer className="border-t border-white/10 px-6 py-8 text-center text-xs tracking-widest text-white/35">MCLEE GLOBAL · INTELLIGENCE IS THE ENGINE. TECHNOLOGY IS THE INFRASTRUCTURE. SERVICE IS THE PURPOSE.</footer>
 </main>;
}