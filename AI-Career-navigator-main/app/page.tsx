import Link from "next/link";
import ChatBot from "@/components/ChatBot";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 relative overflow-hidden">
      
      {/* Title with animation */}
      <h1 className="text-6xl font-extrabold text-black mb-6 animate-pulse z-10">
        🤖 AI Career Navigator
      </h1>

      {/* Subtitle */}
      <p className="text-lg text-gray-700 mb-12 text-center max-w-2xl z-10">
        Discover your ideal career path or switch domains with personalized assessments and guidance! 💡✨
      </p>

      {/* Feature Cards */}
      <div className="flex flex-col sm:flex-row sm:space-x-8 space-y-6 sm:space-y-0 z-10">
        <Link href="/student-test" passHref>
          <div className="bg-white rounded-3xl shadow-xl p-8 w-72 text-center cursor-pointer transform hover:-translate-y-2 hover:scale-105 transition-all duration-300">
            <div className="text-5xl mb-4">🎓</div>
            <h2 className="text-2xl font-bold mb-2 text-black">Student Career Path</h2>
            <p className="text-gray-600">
              Take a mini-test, explore career options, and get personalized guidance to kickstart your journey!
            </p>
          </div>
        </Link>

        <Link href="/career-changer" passHref>
          <div className="bg-white rounded-3xl shadow-xl p-8 w-72 text-center cursor-pointer transform hover:-translate-y-2 hover:scale-105 transition-all duration-300">
            <div className="text-5xl mb-4">🔄</div>
            <h2 className="text-2xl font-bold mb-2 text-black">Career Changer Path</h2>
            <p className="text-gray-600">
              Evaluate your skills and interests, switch domains confidently, and see what resources you need to succeed!
            </p>
          </div>
        </Link>
      </div>

      {/* Extra Call-to-Action */}
      <p className="text-gray-600 mt-12 text-center max-w-xl text-lg animate-fadeIn z-10">
        Start your journey now and get clear, personalized insights into careers that fit you best! 🌟🚀
      </p>

      {/* Floating ChatBot */}
      <ChatBot />

      {/* Decorative floating emojis */}
      <div className="absolute top-10 left-10 text-4xl animate-bounce text-blue-300">🤖</div>
      <div className="absolute bottom-20 right-12 text-4xl animate-spin text-purple-300">📊</div>
      <div className="absolute top-1/2 right-16 text-5xl animate-pulse text-pink-300">✨</div>
      <div className="absolute bottom-1/4 left-20 text-3xl animate-spin-slow text-green-300">🖥️</div>
      <div className="absolute top-1/5 right-1/4 text-3xl animate-bounce-slow text-teal-300">💡</div>
    </main>
  );
}
