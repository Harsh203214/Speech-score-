import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function BarChart({ data }) {
  const scores = [
    data.voice_clarity,
    data.tone_emotion,
    data.pacing_fluency,
    data.body_language,
    data.eye_contact_score,
    data.confidence
  ];

  const labels = [
    "Voice Clarity",
    "Tone & Emotion",
    "Pacing & Fluency",
    "Body Language",
    "Eye Contact",
    "Confidence"
  ];

  const chartData = {
    labels,
    datasets: [
      {
        label: "Speech Skill Score",
        data: scores,
        backgroundColor: "#14b8a6",
      },
    ],
  };

  const options = {
    indexAxis: "y",
    responsive: true,
    plugins: {
      legend: { display: true },
      title: { display: true, text: "Speech Skill Breakdown", color: "white" }
    },
    scales: {
      x: { min: 0, max: 10, ticks: { color: "white" } },
      y: { ticks: { color: "white" } }
    },
  };

  return <Bar data={chartData} options={options} />;
}
