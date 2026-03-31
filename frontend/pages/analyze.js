import AnalyzeTabs from "../components/AnalyzeTabs";

export default function Analyze() {
  return (
    <div className="fade-in">
      <h1 className="text-2xl font-bold mb-2">Analyze Your Speech</h1>

      <p className="text-gray-300 text-sm mb-5">
        Choose a method below to analyze your speaking skills. Upload a video/audio file or
        use real-time camera & microphone input for instant TED-style feedback.
      </p>

      <AnalyzeTabs />
    </div>
  );
}
