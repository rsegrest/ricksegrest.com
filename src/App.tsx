import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { HomePage } from "@/pages/HomePage";
import { ResumePage } from "@/pages/ResumePage";
import { AboutPage } from "@/pages/AboutPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ProjectPage } from "@/pages/ProjectPage";
import { BlogListPage } from "@/pages/BlogListPage";
import { BlogPostPage } from "@/pages/BlogPostPage";
import { ServicesPage } from "@/pages/ServicesPage";
import { ServicesAgriculturePage } from "@/pages/ServicesAgriculturePage";
import { FEATURES } from "@/site/content";
import { ClosingCard, SiteFooter, SiteNav } from "@/site/SiteChrome";
import "@/site/paper.css";

/** New page: start at the top, unless the link points at an anchor (#gallery). */
function ScrollOnNavigate() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo({ top: 0 });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  useEffect(() => { document.body.classList.add("paper"); }, []);
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "") || "/"}>
      <div className="paper-site">
        <a className="btn primary skip" href="#main">Skip to content</a>
        <ScrollOnNavigate />
        <SiteNav />
        <main id="main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/blog" element={<BlogListPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="/about" element={<AboutPage />} />
            {FEATURES.services && <Route path="/services" element={<ServicesPage />} />}
            {FEATURES.services && <Route path="/services/agriculture" element={<ServicesAgriculturePage />} />}
            <Route path="/project/:id" element={<ProjectPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <ClosingCard />
        <SiteFooter />
      </div>
    </BrowserRouter>
  );
}
