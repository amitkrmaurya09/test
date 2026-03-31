export default function App() {
  return (
    <div className="bg-black text-cyan-200 min-h-screen p-6">
      
      {/* Navbar */}
      <div className="flex justify-between items-center border-b border-cyan-800 pb-4">
        <h1 className="text-2xl font-bold">⚡ Test UI</h1>
        <p className="text-sm opacity-70">
          ENV: {import.meta.env.VITE_MY_SECRET}
        </p>
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        
        {/* Card 1 */}
        <div className="p-4 bg-gray-900 rounded-xl shadow-lg hover:scale-105 transition">
          <h2 className="text-lg font-semibold mb-2">User</h2>
          <p>Name: Amit</p>
          <p>Status: Active</p>
        </div>

        {/* Card 2 */}
        <div className="p-4 bg-gray-900 rounded-xl shadow-lg hover:scale-105 transition">
          <h2 className="text-lg font-semibold mb-2">Stats</h2>
          <p>Posts: 12</p>
          <p>Likes: 340</p>
        </div>

        {/* Card 3 */}
        <div className="p-4 bg-gray-900 rounded-xl shadow-lg hover:scale-105 transition">
          <h2 className="text-lg font-semibold mb-2">Actions</h2>
          <button className="bg-cyan-500 text-black px-4 py-2 rounded mt-2 hover:bg-cyan-400">
            Click Me
          </button>
        </div>

      </div>

      {/* Footer */}
      <div className="mt-10 text-center text-sm opacity-60">
        Dummy UI for testing 🚀
      </div>

    </div>
  );
}