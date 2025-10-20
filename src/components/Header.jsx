import { BookOpen } from "lucide-react";
function Header() {
  return (
    <nav className="fixed top-0 w-full bg-black bg-opacity-90 backdrop-blur-md z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <BookOpen className="w-8 h-8 text-white" />
            <span className="text-xl font-bold">LearnPath</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a
              href="#paths"
              className="text-gray-300 hover:text-white transition"
            >
              Paths
            </a>
            <a
              href="#features"
              className="text-gray-300 hover:text-white transition"
            >
              Features
            </a>
            <a
              href="#about"
              className="text-gray-300 hover:text-white transition"
            >
              About
            </a>
            <a
              href="#contact"
              className="text-gray-300 hover:text-white transition"
            >
              Contact
            </a>
          </div>
          <div className="flex space-x-4">
            <button className="text-gray-300 hover:text-white transition">
              Sign In
            </button>
            <button className="bg-white text-black px-6 py-2 rounded-lg hover:bg-gray-200 transition">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Header;
