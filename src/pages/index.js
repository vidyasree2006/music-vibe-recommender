import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-purple-400 to-pink-500 text-white px-4">
      <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold mb-6 text-center">
        🎧 Welcome to Music Vibe
      </h1>

      <p className="text-lg sm:text-xl lg:text-2xl mb-8 text-center">
        Discover songs based on your mood.
      </p>

      {/* Get Started Button */}
      <Link
        href="/recommender"
        className="bg-white text-purple-700 font-bold py-2 px-4 sm:py-3 sm:px-6 rounded-lg hover:bg-gray-200 transition text-sm sm:text-base lg:text-lg"
      >
        Get Started
      </Link>
    </div>
  );
}

