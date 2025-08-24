import { useState } from "react";

export default function Recommender() {
  const [mood, setMood] = useState("");
  const [recommendation, setRecommendation] = useState("");

  const vibes = {
    happy: "🎶 'Happy' by Pharrell Williams",
    sad: "🎶 'Someone Like You' by Adele",
    energetic: "🎶 'Stronger' by Kanye West",
    relaxed: "🎶 'Weightless' by Marconi Union",
    romantic: "🎶 'Perfect' by Ed Sheeran",
  };

  const handleRecommend = () => {
    if (mood.toLowerCase() in vibes) {
      setRecommendation(vibes[mood.toLowerCase()]);
    } else {
      setRecommendation("😅 Sorry, I don’t have a vibe for that mood yet!");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-purple-400 to-pink-500 text-white px-4">
      <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold mb-6 text-center">
        🎧 Music Vibe Recommender
      </h1>

      <input
        type="text"
        placeholder="Enter your mood (happy, sad, energetic...)"
        value={mood}
        onChange={(e) => setMood(e.target.value)}
        className="px-4 py-2 rounded-lg w-full max-w-sm mb-4 border-2 border-white text-white 
                   placeholder-purple-200 bg-purple-600/30 
                   text-base sm:text-lg lg:text-xl 
                   placeholder:text-sm sm:placeholder:text-base 
                   focus:outline-none focus:ring-2 focus:ring-pink-300"
      />

      <button
        onClick={handleRecommend}
        className="px-4 sm:px-6 py-2 sm:py-3 bg-black bg-opacity-50 rounded-lg 
                   hover:bg-opacity-70 transition text-sm sm:text-base lg:text-lg"
      >
        Get Recommendation
      </button>

      {recommendation && (
        <p className="mt-6 text-lg sm:text-xl lg:text-2xl text-center px-2">
          {recommendation}
        </p>
      )}
    </div>
  );
}
