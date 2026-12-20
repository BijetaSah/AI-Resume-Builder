import { useEffect } from "react";
import { useLocation } from "react-router";
import Hero from "../components/hero/Hero";
import Features from "../components/features/Features";

export default function Home() {
  const { hash } = useLocation();

  // Support links like "/#features" coming from other pages
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
  }, [hash]);

  return (
    <>
      <Hero />
      <Features />
    </>
  );
}
