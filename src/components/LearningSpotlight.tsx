import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Layers3 } from "lucide-react";
import { learningResources } from "@/data/learning";

export default function LearningSpotlight() {
  const [selected, setSelected] = useState(0);
  const reduce = useReducedMotion();
  const resource = learningResources[selected];
  return <div className="learning-spotlight">
    <div className="spotlight-chrome"><span className="spotlight-dots" aria-hidden="true"><i /><i /><i /></span><span>Data Maroc / learning in public</span><Layers3 size={14} aria-hidden="true" /></div>
    <div className="spotlight-visual">
      <AnimatePresence mode="wait" initial={false}>
        <motion.a key={resource.id} href={resource.url} target="_blank" rel="noopener noreferrer"
          aria-label={resource.action + ": " + resource.title}
          initial={reduce ? false : { opacity: 0, scale: 1.015 }} animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.22 }}>
          <img src={resource.image} alt={resource.imageAlt} width={1671} height={940} />
        </motion.a>
      </AnimatePresence>
    </div>
    <div className="spotlight-caption" aria-live="polite" aria-atomic="true">
      <div><p>{resource.tag}</p><h3>{resource.title}</h3></div>
      <a href={resource.url} target="_blank" rel="noopener noreferrer" aria-label={resource.action + ": " + resource.title}><ArrowUpRight size={20} /></a>
    </div>
    <div className="spotlight-selectors" role="group" aria-label="Choose a learning preview">
      {learningResources.map((item, index) => <button key={item.id} onClick={() => setSelected(index)}
        aria-pressed={index === selected} aria-label={"Preview " + item.title}
        className={selected === index ? "is-selected" : ""}><span /><span className="sr-only">{item.title}</span></button>)}
    </div>
  </div>;
}
