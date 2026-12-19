import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Github, Linkedin } from "lucide-react";
import { user } from "@/data/user";
export default function Contact() {
  return <section id="contact" className="py-20 bg-secondary/30">
    <div className="container max-w-4xl mx-auto px-4 text-center">
      <h2 className="text-4xl md:text-5xl font-bold mb-5">Let's Build <span className="text-gradient">Something Useful</span></h2>
      <p className="text-lg text-secondary-custom mb-10">Have an AI engineering challenge, a collaboration in mind, or an invitation to share knowledge? Let's talk.</p>
      <Card className="service-card p-6 md:p-10">
        <p className="text-sm text-secondary-custom mb-3">Based in {user.location}</p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 mt-7">
          <Button variant="hero" asChild><a href={user.social.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="w-4 h-4 mr-2" />Connect on LinkedIn</a></Button>
          <Button variant="outline" asChild><a href={user.social.github} target="_blank" rel="noopener noreferrer"><Github className="w-4 h-4 mr-2" />GitHub</a></Button>
        </div>
      </Card>
    </div>
  </section>;
}
