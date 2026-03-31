import { useState, useRef } from "react";

export default function AnalyzeTabs() {
  const [activeTab, setActiveTab] = useState("video");
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");

  const handleVideoUpload = async () => {
    if (!file) return setError("⚠ Please upload a video file.");
    try {
      const formData = new FormData();
      formData.append("video", file);

      const res = await fetch("http://localhost:8000/api/analyze/upload/video", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();
      localStorage.setItem("analysis", JSON.stringify(result));
      window.location.href = "/dashboard";
    } catch (err) {
      setError("❌ Upload failed. Check server.");
    }
  };

  const handleAudioUpload = async () => {
    if (!file) return setError("⚠ Please upload an audio file.");
    try {
      const formData = new FormData();
      formData.append("audio", file);

      const res = await fetch("http://localhost:8000/api/analyze/upload/audio", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();
      localStorage.setItem("analysis", JSON.stringify(result));
      window.location.href = "/dashboard";
    } catch (err) {
      setError("❌ Audio upload failed.");
    }
  };

  return (
    <div className="flex justify-center">
      <div className="bg-gray-900/70 border border-teal-400/50 shadow-xl w-[650px] p-8 rounded-2xl backdrop-blur-xl">

        <h2 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-teal-300 to-blue-500 bg-clip-text text-transparent">
          Choose Analysis Method
        </h2>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <button onClick={() => setActiveTab("video")}
            className={`py-3 rounded-xl font-semibold transition ${
              activeTab === "video" ? "bg-teal-500 text-black" : "bg-gray-800 hover:bg-gray-700"
            }`}>
            Upload Video
          </button>

          <button onClick={() => setActiveTab("audio")}
            className={`py-3 rounded-xl font-semibold transition ${
              activeTab === "audio" ? "bg-teal-500 text-black" : "bg-gray-800 hover:bg-gray-700"
            }`}>
            Upload Audio
          </button>

          <button onClick={() => setActiveTab("camera")}
            className={`py-3 rounded-xl font-semibold transition ${
              activeTab === "camera" ? "bg-teal-500 text-black" : "bg-gray-800 hover:bg-gray-700"
            }`}>
            Real-time Camera
          </button>

          <button onClick={() => setActiveTab("mic")}
            className={`py-3 rounded-xl font-semibold transition ${
              activeTab === "mic" ? "bg-teal-500 text-black" : "bg-gray-800 hover:bg-gray-700"
            }`}>
            Real-time Mic
          </button>
        </div>

        {/* UPLOAD VIDEO */}
        {activeTab === "video" && (
          <div className="text-center">
            <input type="file" accept="video/*"
              onChange={(e) => setFile(e.target.files[0])}
              className="block mx-auto border border-gray-600 p-3 rounded-lg w-full bg-gray-800 mb-5"
            />
            <button onClick={handleVideoUpload}
              className="w-full py-3 bg-gradient-to-r from-teal-400 to-green-500 text-black font-bold rounded-xl hover:scale-105 transition">
              🚀 Analyze Video
            </button>
            {error && <p className="text-red-400 text-sm mt-3">{error}</p>}
          </div>
        )}

        {/* UPLOAD AUDIO */}
        {activeTab === "audio" && (
          <div className="text-center">
            <input type="file" accept="audio/*"
              onChange={(e) => setFile(e.target.files[0])}
              className="block mx-auto border border-gray-600 p-3 rounded-lg w-full bg-gray-800 mb-5"
            />
            <button onClick={handleAudioUpload}
              className="w-full py-3 bg-gradient-to-r from-blue-400 to-purple-500 text-black font-bold rounded-xl hover:scale-105 transition">
              🎧 Analyze Audio
            </button>
            {error && <p className="text-red-400 text-sm mt-3">{error}</p>}
          </div>
        )}

        {activeTab === "camera" && (
          <p className="text-center text-teal-300 text-lg mt-4">📷 Real-Time Camera Coming Soon...</p>
        )}

        {activeTab === "mic" && (
          <p className="text-center text-teal-300 text-lg mt-4">🎤 Live Mic Scoring Coming Soon...</p>
        )}
      </div>
    </div>
  );
}
