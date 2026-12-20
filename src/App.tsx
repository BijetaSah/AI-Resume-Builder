import Header from "./components/header/Header";
import Hero from "./components/hero/Hero";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-violet-50/40 font-sans antialiased">
      <Header />
      <main>
        <Hero />
      </main>
    </div>
  );
}
