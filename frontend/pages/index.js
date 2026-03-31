import HeroSection from "../components/HeroSection";

export default function Home() {
  return (
    <div className="fade-in">
      {/* Hero Section UI */}
      <HeroSection />

      {/* Features Section */}
      <section className="mt-16 grid md:grid-cols-3 gap-6">
        {[
          {
            title: "Multi-input analysis",
            text: "Upload video/audio or stream from webcam & mic in real time.",
          },
          {
            title: "TED-style scoring",
            text: "Evaluate clarity, pacing, tone, emotion & body language on a 1–10 scale.",
          },
          {
            title: "Actionable feedback",
            text: "Get strengths, weaknesses & improvement suggestions instantly.",
          },
        ].map((card) => (
          <div
            key={card.title}
            className="rounded-2xl bg-white/5 border border-white/10 p-5 text-sm hover:bg-white/10 transition glass"
          >
            <h3 className="font-semibold mb-2">{card.title}</h3>
            <p className="text-gray-300">{card.text}</p>
          </div>
        ))}
      </section>

      {/* Call to Action */}
      <div className="text-center mt-16 mb-10">
        <h2 className="text-xl font-bold mb-3">Ready to improve your speaking skills?</h2>
        <a
          href="/analyze"
          className="px-6 py-3 rounded-2xl bg-neonAqua text-black font-semibold shadow-lg hover:opacity-90 transition"
        >
          Start Analysis →
        </a>
      </div>
    </div>
  );
}
