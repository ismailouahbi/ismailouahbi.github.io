import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, FileText, Github, Linkedin, MapPin } from "lucide-react";
import { user } from "@/data/user";
import { useNavigate } from "react-router-dom";
import { CountUp } from "./Motion";
import LearningSpotlight from "./LearningSpotlight";

export default function Hero() {
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const entrance = (delay: number) => ({
    initial: reduce ? false as const : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0 : 0.6, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] as const },
  });
  return <section id="home" className="compact-hero">
    <div className="container max-w-6xl mx-auto px-4">
      <div className="hero-layout">
        <div className="hero-copy">
          <motion.p {...entrance(0)} className="hero-location"><MapPin size={14} />{user.location}<span />AI engineer & community mentor</motion.p>
          <motion.h1 {...entrance(0.08)}>Ismail <span className="text-gradient hero-name">Ouahbi</span></motion.h1>
          <motion.h2 {...entrance(0.16)}>Computer vision.<br />Generative AI. <span>Real-world impact.</span></motion.h2>
          <motion.p {...entrance(0.24)} className="hero-description">{user.about.short}</motion.p>
          <motion.div {...entrance(0.32)} className="hero-actions">
            <Button variant="hero" size="lg" className="button-shine" onClick={() => navigate("/projects")}>Explore My Work <ArrowUpRight size={16} /></Button>
            <Button variant="github" size="lg" asChild><a href="./resume.html"><FileText size={16} />View Résumé</a></Button>
          </motion.div>
          <motion.div {...entrance(0.4)} className="hero-socials">
            <a href={user.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Github size={19} /></a>
            <a href={user.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><Linkedin size={19} /></a>
            <span>Engineering systems. Sharing knowledge.</span>
          </motion.div>
        </div>
        <motion.div {...entrance(0.3)} className="hero-showcase">
          <p className="section-eyebrow">From practice to community</p>
          <LearningSpotlight />
          <p className="spotlight-footnote">A glimpse of what I share with Data Maroc.</p>
        </motion.div>
      </div>
      <motion.div {...entrance(0.45)} className="hero-metrics">
        <div><strong><CountUp value={3} suffix="+" /></strong><span>Years in AI</span></div>
        <div><strong><CountUp value={200} suffix="+" /></strong><span>Workshop participants</span></div>
      </motion.div>
    </div>
  </section>;
}
