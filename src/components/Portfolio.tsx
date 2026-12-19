import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectGallery from "./ProjectGallery";

export default function Portfolio() {
  return <section id="portfolio" className="py-20 bg-background">
    <div className="container max-w-6xl mx-auto px-4">
      <div className="text-center mb-14">
        <p className="section-eyebrow">Applied AI / Selected work</p>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured <span className="text-gradient">Projects</span></h2>
        <p className="text-lg text-secondary-custom">Engineering challenges, working systems, and the thinking behind them.</p>
      </div>
      <ProjectGallery items={projects.filter(project => project.isFeatured)} />
      <div className="text-center mt-12"><Button asChild variant="outline" size="lg" className="group">
        <Link to="/projects">View All Projects <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" /></Link>
      </Button></div>
    </div>
  </section>;
}
