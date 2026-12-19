import { MotionConfig } from "framer-motion";
import { HashRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import ProjectsPage from "./pages/ProjectsPage";
import NotFound from "./pages/NotFound";
import AnimatedBackdrop from "./components/AnimatedBackdrop";

// Hash routing supports direct project links and refreshes on GitHub Pages.
export default function App() {
  return <MotionConfig reducedMotion="user">
    <div className="portfolio-shell">
      <AnimatedBackdrop />
      <div className="portfolio-content">
        <HashRouter><Routes>
          <Route path="/" element={<Index />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes></HashRouter>
      </div>
    </div>
  </MotionConfig>;
}
