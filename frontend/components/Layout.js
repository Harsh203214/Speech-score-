import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-darkBg via-black to-deepTeal text-white">
      {/* Top Navigation bar */}
      <Navbar />

      {/* Main content section */}
      <main className="pt-20 pb-10 max-w-6xl mx-auto px-4">
        {children}
      </main>
    </div>
  );
}
