import { CalendarDays, ChevronDown, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";

const organizers = [
  "Samir AIT-SAID", "Soufiane Hammouche", "Adam Abdelwafi", "Meryem Jaha",
  "Hanae Hannache", "Ilias Hamdaoui", "Mohammed Amine Lakhdissi",
  "Mohamed Taha Slimani", "Anwar Nafidi", "Hiba Bensalem",
  "Soukaina El Bahi", "Hafsa Senhaji", "Khallouf Mohammed", "Saad Rammane",
];

export default function AiWeekHighlight() {
  return (
    <Card className="service-card ai-week-highlight mt-5 overflow-hidden" aria-labelledby="ai-week-title">
      <div className="grid lg:grid-cols-2">
        <figure className="ai-week-cover">
          <img
            src="/events/ai-week-2026/speaking.jpg"
            alt="Ismail Ouahbi presenting The Engineer of Tomorrow at AI WEEK 2026"
            width={1280}
            height={960}
            loading="lazy"
          />
          <figcaption>Speaking at AI WEEK 2026 · Berrechid</figcaption>
        </figure>
        <div className="p-5 sm:p-7">
          <p className="text-sm font-medium text-primary">Speaker & round-table moderator</p>
          <h3 id="ai-week-title" className="mt-2 text-2xl font-semibold">AI WEEK 2026</h3>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-secondary-custom">
            <p className="inline-flex items-center gap-2"><CalendarDays size={16} aria-hidden="true" /><time dateTime="2026-12-04">December 4, 2026</time></p>
            <p className="inline-flex items-center gap-2"><MapPin size={16} aria-hidden="true" />ESEF Berrechid, Morocco</p>
          </div>
          <p className="mt-4 leading-relaxed text-secondary-custom">
            I joined students and industry professionals for conversations about engineering careers and turning Morocco’s AI ambitions into practical impact.
          </p>
          <dl className="mt-5 space-y-4">
            <div>
              <dt className="text-sm font-semibold text-primary">Talk</dt>
              <dd className="mt-1 leading-relaxed">The Engineer of Tomorrow — What Companies Really Expect from Junior Engineers?</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-primary">Round-table moderation</dt>
              <dd className="mt-1 leading-relaxed">AI Made in Morocco — From National Vision to Real-World Impact</dd>
            </div>
          </dl>
          <a
            className="mt-5 inline-block text-sm text-primary underline underline-offset-4"
            href="https://gdg.community.dev/events/details/google-gdg-on-campus-university-of-hassan-1-national-school-of-applied-sciences-berrechid-morocco-presents-ai-week-first-day/"
            target="_blank"
            rel="noopener noreferrer"
          >View the official event</a>
        </div>
      </div>
      <details className="compact-disclosure m-4 sm:m-5">
        <summary><span>Photos, guests & acknowledgements</span><ChevronDown size={18} aria-hidden="true" /></summary>
        <div className="grid gap-4 pt-3 sm:grid-cols-2">
          <figure className="ai-week-photo">
            <img src="/events/ai-week-2026/moderating.jpg" alt="A discussion at the AI WEEK 2026 round table" width={1278} height={854} loading="lazy" />
            <figcaption>Conversations on Morocco’s AI future</figcaption>
          </figure>
          <figure className="ai-week-photo">
            <img src="/events/ai-week-2026/conversations.jpg" alt="Ismail Ouahbi exchanging with attendees at AI WEEK 2026" width={1278} height={854} loading="lazy" />
            <figcaption>Connecting with attendees between sessions</figcaption>
          </figure>
        </div>
        <div className="space-y-4 py-4 leading-relaxed text-secondary-custom">
          <p><strong className="text-foreground">Round-table guests.</strong> Zouheir Lakhdissi, Othmane Benslimane, Issam Taqafi, and Mouhsine Lakhdissi.</p>
          <p>
            Special thanks to the <a href="https://www.linkedin.com/company/segula-technologies/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">SEGULA Technologies team in Morocco</a> for their trust and the opportunity to share my professional experience.
          </p>
          <p>
            Thank you to <a href="https://www.linkedin.com/company/gdg-on-campus-ensa-berrechid/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">GDG on Campus ENSA Berrechid</a>, ENSA Berrechid, Université Hassan 1er, and ESEF Berrechid, along with event partners AI Crafters, Prestige Digital Solutions, and Sajay.
          </p>
          <p><strong className="text-foreground">Organizing team.</strong> {organizers.join(", ")}.</p>
          <p>Thank you to the speakers, students, and volunteers for the welcome and engaging exchanges.</p>
        </div>
      </details>
    </Card>
  );
}
