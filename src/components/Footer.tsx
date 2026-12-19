import { talkVideos } from "@/data/talkVideos";
import { Github, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";
import { user } from "@/data/user";
export default function Footer() {
  const links = ["About", "Experience", "Portfolio", "Skills", "Education", ...(talkVideos.length ? ["Talks"] : []), "Contact"];
  return <footer className="bg-card border-t border-border py-10"><div className="container max-w-6xl mx-auto px-4">
    <div className="grid md:grid-cols-3 gap-8 mb-8">
      <div><h3 className="text-2xl font-bold text-gradient mb-4">{user.name}</h3><p className="text-secondary-custom">Computer vision, generative AI, and ML systems for real-world engineering.</p></div>
      <div><h4 className="font-semibold mb-4">Explore</h4><div className="grid grid-cols-2 gap-3 text-secondary-custom">{links.map(label => <Link className="hover:text-primary" to="/" state={{ section: label.toLowerCase() }} key={label}>{label}</Link>)}<a className="hover:text-primary" href="./resume.html">Résumé</a></div></div>
      <div><h4 className="font-semibold mb-4">Connect</h4><div className="flex gap-5">
        <a aria-label="GitHub" className="icon-hover" href={user.social.github} target="_blank" rel="noopener noreferrer"><Github /></a>
        <a aria-label="LinkedIn" className="icon-hover" href={user.social.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin /></a>
      </div></div>
    </div>
    <p className="text-sm text-secondary-custom border-t border-border pt-6">© {new Date().getFullYear()} {user.name}</p>
  </div></footer>;
}
