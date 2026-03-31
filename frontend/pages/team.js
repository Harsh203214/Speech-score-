export default function Team() {
  const members = [
    {
      name: "Harsh Rajput",
      role: "Founder & Lead Developer",
      desc: "Full Stack & AI Engineer focused on real-time multimedia AI and speech analytics.",
    },
    {
      name: "Dishant Mishra",
      role: "ML / Computer Vision Engineer",
      desc: "Specialist in MediaPipe, pose estimation & gesture analysis models.",
    },
    {
      name: "Vikyat Mishra",
      role: "UI/UX & Frontend Designer",
      desc: "Crafts visually captivating user experience with modern animations.",
    },
  ];

  return (
    <div className="fade-in space-y-6">
      <h1 className="text-2xl font-bold">Meet The Team</h1>
      <p className="text-gray-300 text-sm">
        The passionate group behind building Speech Score — combining Artificial Intelligence,
        Speech Processing and modern Web Engineering to help people speak with confidence.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-6">
        {members.map((m, i) => (
          <div
            key={i}
            className="bg-white/5 border border-white/10 rounded-2xl p-5 glass hover:bg-white/10 transition text-center"
          >
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-purpleGradStart to-neonAqua mb-3 flex items-center justify-center font-bold text-black text-xl shadow-md">
              {m.name.charAt(0)}
            </div>

            <h3 className="font-semibold text-neonAqua">{m.name}</h3>
            <p className="text-xs text-gray-300 mb-2">{m.role}</p>
            <p className="text-xs text-gray-400">{m.desc}</p>
          </div>
        ))}
      </div>

      <div className="text-center mt-10">
        <a
          href="/contact"
          className="px-6 py-3 rounded-2xl bg-neonAqua text-black font-semibold shadow-lg transition hover:opacity-80"
        >
          Contact Us
        </a>
      </div>
    </div>
  );
}
