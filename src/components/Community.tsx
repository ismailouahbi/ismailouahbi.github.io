import { Card } from "@/components/ui/card";
import { ArrowUpRight, Users, Youtube, ChevronDown } from "lucide-react";
import { user } from "@/data/user";
import { learningResources } from "@/data/learning";
import AiWeekHighlight from "./AiWeekHighlight";

const activities = [
  { title: "Ramadanyates · AI & Developers", text: "A panel discussion on AI-generated code, security, RAG, and hallucinations with the AI community.", label: "Panel · 2025", url: "https://fr.linkedin.com/posts/ismail-ouahbi-ai_ramadanyates-ia-d%C3%A9veloppement-activity-7311868718597193728-uUey" },
  { title: "Hands-on Machine Learning", text: "A BinatnaData workshop at ENSA Marrakech with Club Brain-X, exploring supervised and unsupervised learning through a practical lab.", label: "Teaching · 2024", url: "https://www.linkedin.com/posts/ismail-ouahbi-ai_datascience-machinelearning-education-activity-7171262517548167170-GqAF" },
  { title: "Data Science & AI in Morocco", text: "A GDG Marrakech conversation about practical experience, developments in AI, and opportunities for local tech enthusiasts.", label: "Community talk · 2024", url: "https://www.linkedin.com/posts/gdg-wtm-marrakesh_exciting-news-from-gdg-marrakech-join-activity-7261718528091738112-kOwt" },
];

export default function Community() {
  return <section id="community">
    <div className="container max-w-6xl mx-auto px-4">
      <div className="section-heading"><div><p className="section-eyebrow">Build. Share. Repeat.</p><h2>Beyond the <span className="text-gradient">Code</span></h2></div><p>Mentoring, teaching, and learning in public.</p></div>
      <Card className="service-card mentor-banner">
        <div className="mentor-icon"><Users size={26} aria-hidden="true" /></div>
        <div className="flex-1 min-w-0">
          <p className="section-eyebrow">Community mentor</p>
          <h3 className="text-xl md:text-2xl font-semibold mb-2">{user.mentorship.community}</h3>
          <p className="text-sm text-secondary-custom leading-relaxed">I'm a mentor in the Data Maroc community, sharing my experience in AI and data science. The community brings Moroccan learners together around AI, automation, and practical projects.</p>
        </div>
        <div className="mentor-links">
          <a href={user.mentorship.url} target="_blank" rel="noopener noreferrer">Explore the community <ArrowUpRight size={16} /></a>
          <a href={user.mentorship.youtube} target="_blank" rel="noopener noreferrer"><Youtube size={16} />Data Maroc on YouTube</a>
        </div>
      </Card>

      <div className="learning-grid">
        {learningResources.map(resource => <a key={resource.id} href={resource.url} target="_blank" rel="noopener noreferrer" className="learning-card service-card group">
          <div className="learning-card-image"><img src={resource.image} alt={resource.imageAlt} loading="lazy" width={1671} height={940} /></div>
          <div className="p-5">
            <p className="text-xs text-primary mb-2">{resource.tag}</p>
            <h3 className="text-lg font-semibold mb-2">{resource.title}</h3>
            <p className="text-sm text-secondary-custom leading-relaxed">{resource.description}</p>
            <span className="inline-flex items-center gap-2 text-sm text-primary mt-4">{resource.action}<ArrowUpRight size={16} /></span>
          </div>
        </a>)}
      </div>

      <AiWeekHighlight />

      <details className="compact-disclosure mt-5">
        <summary><span>Earlier speaking & community appearances <small>{activities.length} highlights</small></span><ChevronDown size={18} /></summary>
        <div className="grid md:grid-cols-3 gap-4 pt-4">
          {activities.map(item => <Card className="service-card p-5 flex flex-col" key={item.title}>
            <p className="text-xs text-primary mb-3">{item.label}</p><h3 className="font-semibold mb-3">{item.title}</h3>
            <p className="text-sm text-secondary-custom leading-relaxed mb-4 flex-grow">{item.text}</p>
            <a className="text-primary text-sm inline-flex items-center gap-2" href={item.url} target="_blank" rel="noopener noreferrer">Read on LinkedIn <ArrowUpRight size={15} /></a>
          </Card>)}
        </div>
      </details>
      <p className="text-xs text-secondary-custom mt-5">Also: SDAD Club Vice President (2021–2023) · Draw Smile Association HR volunteer (2021–2024) · Technical writing on Medium.</p>
    </div>
  </section>;
}
