import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectGallery from "@/components/ProjectGallery";
import Footer from "@/components/Footer";
import { PageMotion, Reveal } from "@/components/Motion";

export default function ProjectsPage() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  return <div className="bg-background min-h-screen">
    <PageMotion />
    <main className="py-16 md:py-20">
      <div className="container max-w-6xl mx-auto px-4">
        <Button asChild variant="ghost" className="mb-10 group"><Link to="/"><ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />Back to Home</Link></Button>
        <Reveal><div className="text-center mb-12">
          <p className="section-eyebrow">Explore by discipline</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">All <span className="text-gradient">Projects</span></h1>
          <p className="text-lg text-secondary-custom max-w-2xl mx-auto">Computer vision, generative AI, and the pipelines that bring models into use.</p>
        </div></Reveal>
        <ProjectGallery items={projects} filterable />
      </div>
    </main>
    <Footer />
  </div>;
}
