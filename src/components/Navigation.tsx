import { talkVideos } from "@/data/talkVideos";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const reduce = useReducedMotion();
  const sections = ["About", "Experience", "Portfolio", "Skills", ...(talkVideos.length ? ["Talks"] : []), "Contact"];
  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>("main section[id]")];
    const update = () => {
      const current = sections.filter(section => section.getBoundingClientRect().top <= 180).at(-1);
      setActive(current?.id ?? "home");
    };
    let frame = 0;
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, []);
  const visit = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "instant" : "smooth" });
  };
  return <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-background/90 backdrop-blur-xl">
    <a href="#/" className="skip-link" onClick={event => { event.preventDefault(); document.getElementById("main-content")?.focus(); }}>Skip to content</a>
    <nav aria-label="Main navigation" className="max-w-6xl mx-auto px-5 py-4 flex flex-wrap items-center justify-between gap-4">
      <button className="font-bold text-lg tracking-tight" onClick={() => visit("home")} aria-label="Ismail Ouahbi, home">ismail<span className="text-gradient">.ouahbi</span></button>
      <button className="md:hidden p-2" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="navigation-links" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <div id="navigation-links" className={(open ? "flex mobile-menu-open" : "hidden") + " md:flex w-full md:w-auto flex-col md:flex-row gap-5 md:gap-7 text-sm text-secondary-custom"}>
        {sections.map(section => <button key={section} aria-current={active === section.toLowerCase() ? "location" : undefined}
          className="nav-link text-left py-1" onClick={() => visit(section.toLowerCase())}>{section}</button>)}
        <a href="./resume.html" className="nav-link text-left py-1">Résumé</a>
      </div>
    </nav>
  </header>;
}
