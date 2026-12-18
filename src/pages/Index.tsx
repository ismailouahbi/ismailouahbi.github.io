import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import Experience from "@/components/Experience";
import Community from "@/components/Community";
import TalkVideos from "@/components/TalkVideos";
import { PageMotion, Reveal } from "@/components/Motion";

export default function Index() {
  const location = useLocation();
  useEffect(() => {
    const section = location.state?.section;
    if (section) document.getElementById(section)?.scrollIntoView({ behavior: "instant" });
  }, [location]);
  return <div className="min-h-screen bg-background compact-page">
    <PageMotion />
    <Navigation />
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <Reveal><About /></Reveal>
      <Reveal><Experience /></Reveal>
      <Reveal><Portfolio /></Reveal>
      <Reveal><Skills /></Reveal>
      <Reveal><Education /></Reveal>
      <Reveal><Services /></Reveal>
      <Reveal><Community /></Reveal>
      <TalkVideos />
      <Reveal><Contact /></Reveal>
    </main>
    <Footer />
  </div>;
}
