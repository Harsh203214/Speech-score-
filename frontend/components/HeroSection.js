import { motion } from "framer-motion";
import Link from "next/link";

export default function HeroSection() {
  return (
    <div className="grid md:grid-cols-2 gap-10 items-center mt-10">
      
      {/* LEFT SECTION - Text Area */}
      <div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-5xl font-extrabold leading-tight"
        >
          Judge your speech like a{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purpleGradStart to-neonAqua">
            TED curator
          </span>
          .
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="mt-4 text-gray-300 text-sm md:text-base"
        >
          Upload or record your talk. Speech Score analyzes your voice, pacing,
          and body language to give you a TED-style communication score and
          actionable improvement feedback in seconds.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="mt-6 flex gap-4"
        >
          <Link
            href="/analyze"
            className="px-6 py-3 rounded-2xl bg-neonAqua text-black font-semibold shadow-lg shadow-neonAqua/40 hover:opacity-90 transition"
          >
            Start Camera →
          </Link>

          <Link
            href="/dashboard"
            className="px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/5 transition text-sm"
          >
            View Dashboard
          </Link>
        </motion.div>
      </div>

      {/* RIGHT SECTION - Visual Card Mock UI */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="relative h-64 md:h-80 rounded-3xl bg-gradient-to-br from-purpleGradStart/40 via-black/60 to-neonAqua/20 border border-white/10 overflow-hidden"
      >
        <div className="absolute inset-6 rounded-3xl bg-black/40 border border-neonAqua/20 flex flex-col justify-between p-4">
          
          <div className="flex justify-between text-xs text-gray-300">
            <span>Live TED-style Score</span>
            <span className="text-neonAqua font-semibold">8.6 / 10</span>
          </div>

          <div className="flex justify-center items-center flex-1">
            <div className="w-32 h-32 rounded-full border-4 border-neonAqua/70 animate-pulseSoft flex items-center justify-center">
              <span className="text-xs text-center leading-tight">
                Camera & <br /> Microphone <br /> Active
              </span>
            </div>
          </div>

          <div className="flex justify-between text-[10px] text-gray-300">
            <span>Voice Clarity: 8.9</span>
            <span>Pacing: 8.2</span>
            <span>Body Language: 8.7</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
