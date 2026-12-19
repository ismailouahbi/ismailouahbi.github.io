import { Card } from "@/components/ui/card";
import { services } from "@/data/services";

export default function Services() {
  return <section id="services">
    <div className="container max-w-6xl mx-auto px-4">
      <div className="section-heading"><div><p className="section-eyebrow">How I can contribute</p><h2>Areas of <span className="text-gradient">Focus</span></h2></div></div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {services.map(service => <Card className="service-card p-5" key={service.title}>
          <service.icon size={26} className="text-primary mb-4" />
          <h3 className="text-base font-semibold mb-3">{service.title}</h3>
          <p className="text-sm text-secondary-custom leading-relaxed">{service.description}</p>
        </Card>)}
      </div>
    </div>
  </section>;
}
