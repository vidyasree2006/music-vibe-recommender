export default function About() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-400 to-indigo-500 text-white px-4">
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-center">
        About Music Vibe
      </h1>

      <p className="max-w-md sm:max-w-xl lg:max-w-2xl text-center text-base sm:text-lg lg:text-xl leading-relaxed">
        Music Vibe is a simple recommender app that suggests songs based on your
        mood. Just type how you feel — and let music guide your vibe! 🎶
      </p>
    </div>
  );
}
