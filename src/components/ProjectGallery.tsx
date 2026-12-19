import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

const categories = ["All", "Computer Vision", "Generative AI", "ML & Data"] as const;
function categoryFor(project: Project) {
  if (project.tech.includes("Computer Vision")) return "Computer Vision";
  if (project.tech.includes("Generative AI")) return "Generative AI";
  return "ML & Data";
}

export default function ProjectGallery({ items, filterable = false }: { items: Project[]; filterable?: boolean }) {
  const [filter, setFilter] = useState<string>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const reduce = useReducedMotion();
  const visible = items.filter(project => filter === "All" || categoryFor(project) === filter);
  return <>
    {filterable && <div className="flex flex-wrap justify-center gap-2 mb-9" role="group" aria-label="Filter projects">
      {categories.map(category => <button key={category} onClick={() => setFilter(category)}
        aria-pressed={category === filter} className={"project-filter " + (category === filter ? "is-selected" : "")}>
        {category}
      </button>)}
    </div>}
    <p className="sr-only" role="status">{visible.length} projects displayed</p>
    <motion.div layout={!reduce} className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
      <AnimatePresence mode="popLayout" initial={false}>
        {visible.map((project, index) => <motion.div key={project.title} layout={!reduce}
          initial={reduce ? false : { opacity: 0, y: 22, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
          transition={{ duration: reduce ? 0 : 0.35, delay: reduce ? 0 : index * 0.04 }}
          className="min-w-0">
          <Card className="service-card project-card group overflow-hidden flex flex-col h-full">
            <div className="relative overflow-hidden h-48">
              <img src={project.image} alt={project.title + " conceptual workflow"} width={720} height={360}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-card/70 to-transparent" />
            </div>
            <CardContent className="p-6 flex flex-col flex-grow">
              <p className="text-xs font-medium text-primary mb-3">{project.status}</p>
              <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
              <p className="text-secondary-custom text-sm leading-relaxed mb-5 flex-grow">{project.shortDescription}</p>
              <div className="flex flex-wrap gap-2 mb-6">{project.tech.slice(0,4).map(tech => <span className="tech-pill" key={tech}>{tech}</span>)}</div>
              <Button variant="outline" className="w-full group/button" aria-label={"Learn more about " + project.title}
                onClick={event => { trigger.current = event.currentTarget; setSelected(project); }}>
                Explore Project <ArrowUpRight className="w-4 h-4 transition-transform group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
              </Button>
            </CardContent>
          </Card>
        </motion.div>)}
      </AnimatePresence>
    </motion.div>
    <Dialog open={selected !== null} onOpenChange={open => { if (!open) setSelected(null); }}>
      {selected && <DialogContent className="bg-card border-border text-foreground sm:max-w-[650px] max-h-[90vh] overflow-y-auto"
        onCloseAutoFocus={event => { event.preventDefault(); trigger.current?.focus(); }}>
        <DialogHeader>
          <p className="text-primary text-xs mb-2">{selected.status}</p>
          <DialogTitle className="text-2xl text-gradient mb-2">{selected.title}</DialogTitle>
          <DialogDescription className="text-secondary-custom leading-relaxed">{selected.fullDescription}</DialogDescription>
        </DialogHeader>
        <div className="py-4"><h4 className="font-semibold mb-3">Technologies Used</h4>
          <div className="flex flex-wrap gap-2">{selected.tech.map(tech => <span className="tech-pill" key={tech}>{tech}</span>)}</div>
        </div>
        {(selected.github || selected.demo) && <div className="flex gap-4">
          {selected.github && <a href={selected.github} target="_blank" rel="noopener noreferrer" className="text-primary">View Code</a>}
          {selected.demo && <a href={selected.demo} target="_blank" rel="noopener noreferrer" className="text-primary">Live Demo</a>}
        </div>}
      </DialogContent>}
    </Dialog>
  </>;
}
