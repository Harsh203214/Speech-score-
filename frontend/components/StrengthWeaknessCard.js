export default function StrengthWeaknessCard({ summary }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-sm grid md:grid-cols-3 gap-6 glass">

      {/* Strengths Section */}
      <div>
        <h3 className="font-semibold mb-2 text-neonAqua">Strengths</h3>
        {summary.strengths && summary.strengths.length > 0 ? (
          <ul className="text-gray-200 text-xs space-y-1">
            {summary.strengths.map((s, i) => (
              <li key={i}>• {s}</li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400 text-xs">No strengths detected.</p>
        )}
      </div>

      {/* Weaknesses Section */}
      <div>
        <h3 className="font-semibold mb-2 text-royal">Weaknesses</h3>
        {summary.weaknesses && summary.weaknesses.length > 0 ? (
          <ul className="text-gray-200 text-xs space-y-1">
            {summary.weaknesses.map((w, i) => (
              <li key={i}>• {w}</li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400 text-xs">No weaknesses identified.</p>
        )}
      </div>

      {/* Suggestions Section */}
      <div>
        <h3 className="font-semibold mb-2 text-purpleGradStart">Suggestions</h3>
        {summary.suggestions && summary.suggestions.length > 0 ? (
          <ul className="text-gray-200 text-xs space-y-1">
            {summary.suggestions.map((sug, i) => (
              <li key={i}>• {sug}</li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400 text-xs">No suggestions available.</p>
        )}
      </div>

    </div>
  );
}
