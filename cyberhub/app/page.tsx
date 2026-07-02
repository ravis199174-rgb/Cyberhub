export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
      <h1 className="text-5xl font-bold text-green-400 mb-6">
        🚀 CyberHub
      </h1>

      <p className="text-xl text-gray-300 text-center max-w-2xl">
        Welcome to CyberHub
      </p>

      <p className="text-gray-400 mt-4 text-center max-w-3xl">
        AI Powered Cybersecurity Learning Platform
      </p>

      <div className="mt-10 flex gap-4">
        <button className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-xl font-semibold">
          Start Learning
        </button>

        <button className="border border-green-500 px-6 py-3 rounded-xl hover:bg-green-500 hover:text-black">
          Explore
        </button>
      </div>
    </main>
  );
}