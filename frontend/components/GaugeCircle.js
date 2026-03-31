import React from "react";

const GaugeCircle = ({ score }) => {
  const normalized = (score / 10) * 100;

  return (
    <div className="flex flex-col items-center justify-center my-6">
      <div className="relative w-52 h-52 flex items-center justify-center">
        <svg className="absolute transform -rotate-90" width="210" height="210">
          <circle
            cx="105"
            cy="105"
            r="90"
            stroke="rgba(0, 255, 200, 0.25)"
            strokeWidth="15"
            fill="none"
          />
          <circle
            cx="105"
            cy="105"
            r="90"
            stroke="url(#glow)"
            strokeWidth="15"
            strokeDasharray="565"
            strokeDashoffset={565 - (565 * normalized) / 100}
            strokeLinecap="round"
            fill="none"
            className="transition-all duration-700"
          />
          <defs>
            <linearGradient id="glow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00F0FF" />
              <stop offset="100%" stopColor="#00FFA3" />
            </linearGradient>
          </defs>
        </svg>

        <div className="text-4xl font-bold text-white drop-shadow-lg">
          {score.toFixed(1)}
        </div>
      </div>
      <p className="text-lg text-gray-300 mt-2">TED-Style Score</p>
    </div>
  );
};

export default GaugeCircle;
