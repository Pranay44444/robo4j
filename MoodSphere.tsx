import React, { useState } from "react";
import { motion } from "framer-motion";

const moods = [
  { name: "Calm", color: "#00FFFF" },
  { name: "Energetic", color: "#FF4500" },
  { name: "Happy", color: "#FFD700" },
  { name: "Mysterious", color: "#8A2BE2" },
  { name: "Romantic", color: "#FF69B4" },
];

const MoodSphere: React.FC = () => {
  const [mood, setMood] = useState(moods[0]);
  const [hover, setHover] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 100;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 100;
    setHover({ x, y });
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-black text-white">
      <motion.div
        className="rounded-full"
        onMouseMove={handleMouseMove}
        style={{
          width: 200,
          height: 200,
          background: `radial-gradient(circle at ${50 + hover.x / 2}% ${50 + hover.y / 2}%, ${mood.color}, #000)`,
          boxShadow: `0 0 60px 15px ${mood.color}55`,
        }}
        animate={{
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
      />
      <div className="mt-6 text-center">
        <h2 className="text-xl font-semibold">Mood: {mood.name}</h2>
        <div className="flex gap-2 mt-3">
          {moods.map((m) => (
            <button
              key={m.name}
              onClick={() => setMood(m)}
              className="px-3 py-1 rounded-lg border border-white hover:bg-white hover:text-black transition"
            >
              {m.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MoodSphere;
