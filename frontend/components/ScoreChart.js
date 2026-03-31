import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";

export default function ScoreChart({ scores }) {
  const data = [
    { metric: "Voice Clarity", value: scores.voice_clarity },
    { metric: "Tone & Emotion", value: scores.tone_emotion },
    { metric: "Pacing & Fluency", value: scores.pacing_fluency },
    { metric: "Body Language", value: scores.body_language },
  ];

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-4 glass">
      <h3 className="font-semibold mb-3 text-sm">Score Breakdown</h3>

      <ResponsiveContainer width="100%" height={260}>
        <RadarChart data={data} outerRadius={90}>
          <PolarGrid stroke="#ffffff30" />
          <PolarAngleAxis dataKey="metric" tick={{ fill: "#fff", fontSize: 10 }} />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 10]}
            tick={{ fill: "#fff", fontSize: 8 }}
            stroke="#ffffff30"
          />

          <Radar
            name="Score"
            dataKey="value"
            stroke="#00FFC6"
            fill="#00FFC6"
            fillOpacity={0.6}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
