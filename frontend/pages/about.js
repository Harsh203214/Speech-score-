export default function About() {
  return (
    <div className="fade-in space-y-6">
      <h1 className="text-2xl font-bold">About Speech Score</h1>
      <p className="text-gray-300 text-sm">
        Speech Score is an AI-powered real-time communication analysis engine designed to
        evaluate speaking performance with TED-style precision. Whether you're preparing for
        a public speech, job interview, classroom presentation or professional pitch,
        Speech Score helps you elevate your speaking confidence.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mt-6">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 glass">
          <h3 className="font-semibold mb-2 text-neonAqua">Mission</h3>
          <p className="text-xs text-gray-300">
            Our mission is to empower individuals to become confident, expressive and
            impactful communicators by leveraging artificial intelligence and modern speech
            analytics technology.
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 glass">
          <h3 className="font-semibold mb-2 text-purpleGradStart">Technology</h3>
          <p className="text-xs text-gray-300">
            Powered by Whisper ASR, MediaPipe pose detection, Transformer models and real-time
            WebRTC streaming, Speech Score analyzes voice tone, pacing, clarity, gestures and
            body language to generate personalized feedback.
          </p>
        </div>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-5 glass mt-6">
        <h3 className="font-semibold mb-2 text-royal">Who is it for?</h3>
        <ul className="text-xs text-gray-300 space-y-1">
          <li>• Students & Public Speakers</li>
          <li>• Corporate Professionals & Trainers</li>
          <li>• TEDx Speakers & Motivational Speakers</li>
          <li>• Job seekers preparing for interviews</li>
          <li>• Teachers & Educators</li>
        </ul>
      </div>

      <div className="text-center mt-10">
        <p className="text-gray-300 text-sm mb-3">Start practicing your next great talk</p>
        <a
          href="/analyze"
          className="px-6 py-3 rounded-2xl bg-neonAqua text-black font-semibold shadow-lg transition hover:opacity-80"
        >
          Start Analysis →
        </a>
      </div>
    </div>
  );
}
