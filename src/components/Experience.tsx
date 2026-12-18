import { Card } from "@/components/ui/card";
import { Briefcase, ChevronDown } from "lucide-react";
import { currentRole, earlierRoles } from "@/data/experience";

export default function Experience() {
  return <section id="experience">
    <div className="container max-w-6xl mx-auto px-4">
      <div className="section-heading"><div><p className="section-eyebrow">From data to deployed systems</p><h2>Professional <span className="text-gradient">Experience</span></h2></div></div>
      <Card className="service-card current-role">
        <div className="current-role-date"><Briefcase size={24} /><span>{currentRole.date}</span></div>
        <div><h3 className="text-xl font-semibold mb-2">{currentRole.role}</h3><p className="text-sm text-primary mb-3">{currentRole.company}</p><p className="text-sm text-secondary-custom leading-relaxed">{currentRole.description}</p></div>
      </Card>
      <details className="compact-disclosure mt-4">
        <summary><span>Earlier experience <small>{earlierRoles.length} roles · 2021–2024</small></span><ChevronDown size={18} /></summary>
        <div className="grid md:grid-cols-2 gap-4 pt-4">
          {earlierRoles.map(item => <Card key={item.company} className="service-card p-5">
            <p className="text-xs text-primary mb-2">{item.date}</p><h3 className="text-base font-semibold mb-2">{item.role}</h3>
            <p className="text-xs text-secondary-custom mb-3">{item.company}</p><p className="text-sm text-secondary-custom leading-relaxed">{item.description}</p>
          </Card>)}
        </div>
      </details>
    </div>
  </section>;
}
