const songs = [
  { mood: "Happy", song: "🎶 'Happy' by Pharrell Williams" },
  { mood: "Sad", song: "🎶 'Someone Like You' by Adele" },
  { mood: "Energetic", song: "🎶 'Stronger' by Kanye West" },
  { mood: "Relaxed", song: "🎶 'Weightless' by Marconi Union" },
  { mood: "Romantic", song: "🎶 'Perfect' by Ed Sheeran" },
];

export default function Songs() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4">
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-center">
        🎶 Mood Songs List
      </h1>

      <ul className="bg-white text-black rounded-xl p-4 sm:p-6 space-y-2 w-full max-w-md sm:max-w-lg lg:max-w-xl">
        {songs.map((item, index) => (
          <li
            key={index}
            className="p-2 sm:p-3 border-b last:border-none text-sm sm:text-base lg:text-lg"
          >
            <strong>{item.mood}:</strong> {item.song}
          </li>
        ))}
      </ul>
    </div>
  );
}
