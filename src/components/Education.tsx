import { Card } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";
import { education } from "@/data/education";

export default function Education() {
  return <section id="education">
    <div className="container max-w-6xl mx-auto px-4">
      <div className="section-heading"><div><p className="section-eyebrow">The foundations</p><h2>My <span className="text-gradient">Education</span></h2></div></div>
      <div className="grid md:grid-cols-3 gap-4">
        {education.map(item => <Card className="service-card p-5" key={item.degree}>
          <div className="flex justify-between items-center mb-4"><GraduationCap size={23} className="text-primary" /><span className="text-xs text-primary">{item.year}</span></div>
          <h3 className="text-base font-semibold mb-3">{item.degree}</h3>
          <p className="text-sm text-secondary-custom">{item.school}</p>
          <p className="text-xs text-muted-custom mt-3">{item.description}</p>
        </Card>)}
      </div>
    </div>
  </section>;
}
