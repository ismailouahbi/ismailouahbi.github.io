import { ArrowUpRight } from "lucide-react";
import { user } from "@/data/user";

export default function About() {
  return <section id="about" className="compact-about">
    <div className="container max-w-6xl mx-auto px-4 about-layout">
      <div>
        <p className="section-eyebrow">A little context</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Engineering meets <br /><span className="text-gradient">curiosity.</span></h2>
        <p className="text-sm text-secondary-custom mb-5">AI Engineer · SEGULA Technologies<br />Community Mentor · Data Maroc</p>
        <a href={user.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm text-primary inline-flex items-center gap-2 hover:underline">Connect on LinkedIn <ArrowUpRight size={15} /></a>
      </div>
      <div className="space-y-4">{user.about.long.map(paragraph => <p key={paragraph} className="text-secondary-custom leading-relaxed">{paragraph}</p>)}</div>
    </div>
  </section>;
}
