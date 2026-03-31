import { useEffect, useState } from "react";
import GaugeCircle from "../components/GaugeCircle";
import BarChart from "../components/BarChart";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const result = JSON.parse(localStorage.getItem("analysis"));
    console.log("Loaded result:", result);
    if (result) setData(result);
  }, []);

  if (!data) {
    return (
      <div className="text-center py-20 text-gray-300">
        No analysis found. Please run an analysis from the{" "}
        <a href="/analyze" className="text-teal-400 underline">
          Analyze
        </a>{" "}
        page.
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto text-white py-10">
      <h1 className="text-4xl font-bold mb-6">Dashboard</h1>

      {/* Circle Gauge */}
      <GaugeCircle score={data.scores.overall_ted_score} />

      {/* Score Bars */}
      <div className="mt-8">
        <BarChart data={data.scores} />
      </div>

      {/* Feedback Section */}
      <div className="mt-10 bg-gray-900 p-6 rounded-xl">
        <h2 className="text-2xl font-bold mb-3">AI Feedback</h2>

        <h3 className="text-xl text-teal-300 mt-4">Strengths</h3>
        <ul className="list-disc ml-6 text-gray-300">
          {data.strengths_weaknesses?.strengths?.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>

        <h3 className="text-xl text-red-400 mt-4">Weaknesses</h3>
        <ul className="list-disc ml-6 text-gray-300">
          {data.strengths_weaknesses?.weaknesses?.map((w, i) => (
            <li key={i}>{w}</li>
          ))}
        </ul>

        <h3 className="text-xl text-yellow-300 mt-4">Improvement Tips</h3>
        <ul className="list-disc ml-6 text-gray-300">
          {data.strengths_weaknesses?.suggestions?.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
