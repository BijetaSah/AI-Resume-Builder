import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Home from "./pages/Home";
import ResumeBuilder from "./pages/ResumeBuilder";

/** Start each new page at the top (unless the link targets a section like "/#features") */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-linear-to-b from-slate-50 via-white to-violet-50/40 font-sans text-slate-900 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 dark:text-slate-100 antialiased">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/builder" element={<ResumeBuilder />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
