import { createRoot } from "react-dom/client";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { user } from "@/data/user";
import { currentRole, earlierRoles } from "@/data/experience";
import { education } from "@/data/education";
import { skillCategories } from "@/data/skills";
import "./index.css";
import "./portfolio.css";

function Resume() {
  return (
    <div className="portfolio-shell">
      <main className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
        <a href="./" className="inline-flex items-center gap-2 text-sm text-secondary-custom hover:text-primary">
          <ArrowLeft size={16} /> Back to portfolio
        </a>

        <header className="mb-10 mt-8 border-b border-border pb-8">
          <p className="section-eyebrow mb-3">Résumé</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{user.name}</h1>
          <p className="mt-3 text-lg text-secondary-custom">{user.title}</p>
          <p className="mt-4 max-w-2xl leading-relaxed text-secondary-custom">{user.about.short}</p>
          <a href={user.social.linkedin} className="mt-5 inline-flex items-center gap-2 text-sm text-primary hover:underline">
            LinkedIn <ArrowUpRight size={15} />
          </a>
        </header>

        <section aria-labelledby="resume-experience">
          <h2 id="resume-experience" className="mb-5 font-semibold">Experience</h2>
          <article className="service-card rounded-lg border p-5 sm:p-6">
            <p className="text-sm text-primary">{currentRole.date}</p>
            <h3 className="mt-2 text-xl font-semibold">{currentRole.role}</h3>
            <p className="mt-1 text-sm text-secondary-custom">{currentRole.company}</p>
            <p className="mt-4 leading-relaxed text-secondary-custom">{currentRole.description}</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-secondary-custom">
              {currentRole.highlights.map(({ area, contribution }) => (
                <li key={area}><strong className="text-foreground">{area}.</strong> {contribution}</li>
              ))}
            </ul>
          </article>
          <ol className="mt-4 divide-y divide-border">
            {earlierRoles.map(item => (
              <li key={item.company} className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr] sm:gap-4">
                <p className="text-sm text-primary">{item.date}</p>
                <div>
                  <h3 className="font-semibold">{item.role}</h3>
                  <p className="mt-1 text-sm text-secondary-custom">{item.company}</p>
                  <p className="mt-2 text-sm leading-relaxed text-secondary-custom">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="resume-education" className="mt-8 border-t border-border pt-8">
          <h2 id="resume-education" className="mb-3 font-semibold">Education</h2>
          <ul className="divide-y divide-border">
            {education.map(item => (
              <li key={item.degree} className="grid gap-2 py-4 sm:grid-cols-[10rem_1fr] sm:gap-4">
                <p className="text-sm text-primary">{item.year}</p>
                <div>
                  <h3 className="font-semibold">{item.degree}</h3>
                  <p className="mt-1 text-sm text-secondary-custom">{item.school}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="resume-skills" className="mt-8 border-t border-border pt-8">
          <h2 id="resume-skills" className="mb-4 font-semibold">Skills</h2>
          <ul className="flex flex-wrap gap-2">
            {skillCategories.map(({ title }) => <li key={title} className="tech-pill">{title}</li>)}
          </ul>
        </section>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<Resume />);
