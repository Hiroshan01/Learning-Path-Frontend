import { useState } from "react";
import {
  BookOpen,
  Users,
  Award,
  TrendingUp,
  ChevronRight,
  Play,
  Star,
  Clock,
  CheckCircle,
} from "lucide-react";
function Home() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const learningPaths = [
    {
      id: 1,
      title: "Web Development",
      description: "Master modern web technologies from basics to advanced",
      duration: "12 weeks",
      students: "2,340",
      rating: 4.8,
      level: "Beginner to Advanced",
    },
    {
      id: 2,
      title: "Data Science",
      description: "Learn data analysis, machine learning, and AI fundamentals",
      duration: "16 weeks",
      students: "1,890",
      rating: 4.9,
      level: "Intermediate",
    },
    {
      id: 3,
      title: "Mobile Development",
      description: "Build native and cross-platform mobile applications",
      duration: "10 weeks",
      students: "1,560",
      rating: 4.7,
      level: "Beginner",
    },
    {
      id: 4,
      title: "Cloud Computing",
      description: "Master AWS, Azure, and modern cloud architectures",
      duration: "14 weeks",
      students: "1,230",
      rating: 4.8,
      level: "Advanced",
    },
  ];

  const features = [
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Structured Learning",
      description:
        "Follow carefully crafted paths designed by industry experts",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community Support",
      description: "Connect with thousands of learners and mentors worldwide",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Certification",
      description: "Earn recognized certificates upon completion of each path",
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Track Progress",
      description: "Monitor your learning journey with detailed analytics",
    },
  ];

  const stats = [
    { number: "50K+", label: "Active Learners" },
    { number: "200+", label: "Learning Paths" },
    { number: "95%", label: "Success Rate" },
    { number: "24/7", label: "Support Available" },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1581287053822-fd7bf4f25bf1?auto=format&fit=crop&q=80&w=1470"
            alt="Hero Banner"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/50 to-black"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Master Your Future
            <span className="block text-gray-400 mt-2">One Path at a Time</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Embark on structured learning journeys designed to transform you
            into an industry-ready professional
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-white text-black px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-200 transition flex items-center justify-center space-x-2">
              <span>Explore Paths</span>
              <ChevronRight className="w-5 h-5" />
            </button>
            <button className="border-2 border-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-black transition flex items-center justify-center space-x-2">
              <Play className="w-5 h-5" />
              <span>Watch Demo</span>
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Choose LearnPath
            </h2>
            <p className="text-xl text-gray-400">
              Everything you need to succeed in your learning journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-black p-8 rounded-xl border border-gray-800 hover:border-white transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="text-white mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Paths Section */}
      <section id="paths" className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Popular Learning Paths
            </h2>
            <p className="text-xl text-gray-400">
              Start your journey with our most loved courses
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {learningPaths.map((path) => (
              <div
                key={path.id}
                className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-white transition-all duration-300 cursor-pointer"
                onMouseEnter={() => setHoveredCard(path.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold">{path.title}</h3>
                    <span className="bg-white text-black text-xs px-3 py-1 rounded-full">
                      {path.level}
                    </span>
                  </div>
                  <p className="text-gray-400 mb-6">{path.description}</p>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="flex items-center space-x-2 text-sm text-gray-400">
                      <Clock className="w-4 h-4" />
                      <span>{path.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-400">
                      <Users className="w-4 h-4" />
                      <span>{path.students}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-400">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{path.rating}</span>
                    </div>
                  </div>

                  <button
                    className={`w-full py-3 rounded-lg font-semibold transition-all flex items-center justify-center space-x-2 ${
                      hoveredCard === path.id
                        ? "bg-white text-black"
                        : "bg-gray-800 text-white border border-gray-700"
                    }`}
                  >
                    <span>Start Learning</span>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Learning?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Join thousands of learners who are already transforming their
            careers
          </p>
          <button className="bg-white text-black px-12 py-4 rounded-lg text-lg font-semibold hover:bg-gray-200 transition">
            Get Started for Free
          </button>
        </div>
      </section>
    </div>
  );
}

export default Home;
