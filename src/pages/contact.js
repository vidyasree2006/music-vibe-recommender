export default function Contact() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-green-400 to-teal-500 text-white px-4">
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-center">
        Contact Us
      </h1>

      <form className="flex flex-col gap-4 bg-white p-6 sm:p-8 rounded-xl text-black w-full max-w-md">
        <input
          type="text"
          placeholder="Your Name"
          className="border-2 border-black px-4 py-2 rounded-lg text-base sm:text-lg"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="border-2 border-black px-4 py-2 rounded-lg text-base sm:text-lg"
        />
        <textarea
          placeholder="Your Message"
          className="px-4 py-2 rounded-lg border-2 border-black text-base sm:text-lg"
          rows="4"
        ></textarea>
        <button className="bg-black text-white py-2 sm:py-3 rounded-lg hover:bg-gray-800 text-base sm:text-lg">
          Send
        </button>
      </form>
    </div>
  );
}
