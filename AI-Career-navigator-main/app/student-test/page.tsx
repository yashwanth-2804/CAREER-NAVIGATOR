"use client";
import { useState, useEffect } from "react";

type CareerData = {
  career_id: number;
  career_name: string;
  domain: string;
  skills_required: string[];
  interests_required: string[];
  recommended_courses: string[];
};

type Question = {
  question: string;
  domain: string;
};

const domainColors: { [key: string]: string } = {
  "Data Science": "bg-blue-200",
  "Software Engineering": "bg-purple-200",
  "Web Development": "bg-green-200",
  "UI/UX Design": "bg-pink-200",
  "Cloud & DevOps": "bg-yellow-200",
  "AI/ML": "bg-red-200",
  "Mobile Development": "bg-indigo-200",
  "Backend/Systems": "bg-teal-200"
};

const domainEmojis: { [key: string]: string } = {
  "Data Science": "📊",
  "Software Engineering": "💻",
  "Web Development": "🌐",
  "UI/UX Design": "🎨",
  "Cloud & DevOps": "☁️",
  "AI/ML": "🤖",
  "Mobile Development": "📱",
  "Backend/Systems": "🖥️"
};

export default function StudentTest() {
  const [personalInfo, setPersonalInfo] = useState({ name: "", skills: "", interests: "" });
  const [gpa, setGpa] = useState("");
  const [infoSubmitted, setInfoSubmitted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [domain: string]: number }>({});
  const [dataset, setDataset] = useState<CareerData[]>([]);
  const [results, setResults] = useState<CareerData[]>([]);

  const questions: Question[] = [
    { question: "Do you enjoy exploring data mysteries? 🔍📊", domain: "Data Science" },
    { question: "Do you love building apps that users can’t live without? 💻✨", domain: "Software Engineering" },
    { question: "Do you enjoy designing interfaces that wow people? 🎨🖌️", domain: "UI/UX Design" },
    { question: "Do you like making apps run on the cloud like magic? ☁️🪄", domain: "Cloud & DevOps" },
    { question: "Are you fascinated by AI and machine learning? 🤖🧠", domain: "AI/ML" },
    { question: "Do you enjoy creating beautiful and interactive websites? 🌐✨", domain: "Web Development" },
    { question: "Do you love making mobile apps that people can’t stop using? 📱🔥", domain: "Mobile Development" },
    { question: "Do you enjoy optimizing systems for peak performance? ⚙️🚀", domain: "Backend/Systems" },
    { question: "Do you like experimenting and innovating with tech? 💡🔬", domain: "AI/ML" },
    { question: "Do you enjoy sketching and prototyping designs? ✏️📐", domain: "UI/UX Design" },
    { question: "Do you like deploying apps quickly and efficiently? 🚀☁️", domain: "Cloud & DevOps" },
    { question: "Do you enjoy cracking algorithm puzzles? 🧩💻", domain: "Software Engineering" },
    { question: "Do you enjoy creating data stories with visuals? 📊🎉", domain: "Data Science" },
    { question: "Do you like making web pages interactive and fun? 🌐🎯", domain: "Web Development" },
    { question: "Do you enjoy building fun and functional Android apps? 🤳🔥", domain: "Mobile Development" }
  ];

  useEffect(() => {
    fetch("/career_dataset.json")
      .then(res => res.json())
      .then(data => setDataset(data))
      .catch(err => console.error("Failed to load dataset:", err));
  }, []);

  const handleInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInfoSubmitted(true);
  };

  const handleAnswerChange = (domain: string, value: number) => {
    setAnswers(prev => ({ ...prev, [domain]: (prev[domain] || 0) + value }));
  };

  const handleTestSubmit = () => {
    const inputSkills = personalInfo.skills.toLowerCase().split(",").map(s => s.trim());
    const inputInterests = personalInfo.interests.toLowerCase().split(",").map(s => s.trim());

    const scored = dataset.map(c => {
      let score = 0;
      score += answers[c.domain] || 0;
      inputSkills.forEach(skill => {
        if (c.skills_required.map(s => s.toLowerCase()).includes(skill)) score += 2;
      });
      inputInterests.forEach(interest => {
        if (c.interests_required.map(i => i.toLowerCase()).includes(interest)) score += 1;
      });
      return { career: c, score };
    });

    scored.sort((a, b) => b.score - a.score);
    setResults(scored.filter(s => s.score > 0).slice(0, 3).map(s => s.career));
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 py-10 px-4 relative overflow-hidden">
      
      {/* Floating Emojis */}
      <div className="absolute top-10 left-10 text-4xl animate-bounce text-blue-300">🤖</div>
      <div className="absolute bottom-20 right-12 text-4xl animate-spin text-purple-300">📊</div>
      <div className="absolute top-1/2 right-16 text-5xl animate-pulse text-pink-300">✨</div>
      <div className="absolute bottom-1/4 left-20 text-3xl animate-spin-slow text-green-300">🖥️</div>
      <div className="absolute top-1/5 right-1/4 text-3xl animate-bounce-slow text-teal-300">💡</div>

      {/* Personal Info */}
      {!infoSubmitted && (
        <div className="max-w-xl mx-auto bg-white p-8 rounded-3xl shadow-xl z-10 animate-fadeIn">
          <h1 className="text-4xl font-bold mb-6 text-center text-black">📝 Student Info</h1>
          <form onSubmit={handleInfoSubmit} className="space-y-4">
            <input
              required
              placeholder="Name"
              className="border p-3 rounded w-full text-black focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={personalInfo.name}
              onChange={e => setPersonalInfo({ ...personalInfo, name: e.target.value })}
            />
            <input
              required
              placeholder="GPA"
              type="number"
              step="0.01"
              className="border p-3 rounded w-full text-black focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={gpa}
              onChange={e => setGpa(e.target.value)}
            />
            <input
              placeholder="Skills (comma separated)"
              className="border p-3 rounded w-full text-black focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={personalInfo.skills}
              onChange={e => setPersonalInfo({ ...personalInfo, skills: e.target.value })}
            />
            <input
              placeholder="Interests (comma separated)"
              className="border p-3 rounded w-full text-black focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={personalInfo.interests}
              onChange={e => setPersonalInfo({ ...personalInfo, interests: e.target.value })}
            />
            <button
              type="submit"
              className="bg-blue-500 text-white font-bold w-full py-3 rounded-2xl hover:bg-blue-600 transition transform hover:scale-105"
            >
              Start Mini Test
            </button>
          </form>
        </div>
      )}

      {/* Mini Test */}
      {infoSubmitted && results.length === 0 && (
        <div className="max-w-xl mx-auto bg-white p-8 rounded-3xl shadow-xl mt-6 z-10 animate-fadeIn">
          <h1 className="text-3xl font-bold mb-4 text-center text-black">💡 Mini Career Test</h1>

          {/* Progress */}
          <div className="mb-6">
            <div className="w-full bg-gray-300 rounded-full h-3">
              <div
                className="bg-blue-500 h-3 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
            <div className="text-black text-sm mt-1 text-center">
              Question {currentQuestionIndex + 1} of {questions.length}
            </div>
          </div>

          {/* Current Question */}
          <div className="flex flex-col items-center p-8 border rounded-3xl shadow-lg mb-6 animate-fadeIn bg-white max-w-xl mx-auto">
            <span className="text-black font-semibold text-xl text-center mb-6">
              {currentQuestionIndex + 1}. {questions[currentQuestionIndex].question}
            </span>
            <div className="flex justify-center gap-6">
              <button
                onClick={() => {
                  handleAnswerChange(questions[currentQuestionIndex].domain, 1);
                  if (currentQuestionIndex < questions.length - 1) setCurrentQuestionIndex(prev => prev + 1);
                  else handleTestSubmit();
                }}
                className="bg-green-500 text-white px-8 py-3 rounded-xl hover:bg-green-600 transition transform hover:scale-105 font-bold"
              >
                ✅ Yes
              </button>
              <button
                onClick={() => {
                  handleAnswerChange(questions[currentQuestionIndex].domain, 0);
                  if (currentQuestionIndex < questions.length - 1) setCurrentQuestionIndex(prev => prev + 1);
                  else handleTestSubmit();
                }}
                className="bg-red-500 text-white px-8 py-3 rounded-xl hover:bg-red-600 transition transform hover:scale-105 font-bold"
              >
                ❌ No
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      {results.length > 0 && (
        <div className="max-w-xl mx-auto mt-8 z-10">
          <h1 className="text-3xl font-bold mb-2 text-center text-black">🎯 Career Recommendations for {personalInfo.name} ✨</h1>
          <div className="text-center mb-6 text-black font-medium">
            GPA: {gpa} 🎓
          </div>
          {results.map((c, idx) => {
            const inputSkills = personalInfo.skills.toLowerCase().split(",").map(s => s.trim());
            const matchedSkills = c.skills_required.filter(skill => inputSkills.includes(skill.toLowerCase()));
            return (
              <div
                key={c.career_id}
                className={`p-6 border rounded-3xl mb-6 shadow-xl ${domainColors[c.domain]} animate-fadeIn`}
              >
                <div className="text-2xl font-bold mb-2 text-black">
                  {domainEmojis[c.domain]} {c.career_name} {idx === 0 ? "🏆" : ""}
                </div>
                <div className="text-black mb-2 font-medium">Domain: {c.domain} 💡</div>
                <div className="text-black font-medium mb-2">Matched Skills 🛠️:</div>
                <div className="flex flex-wrap gap-2 mb-2">
                  {matchedSkills.length > 0 ? matchedSkills.map(skill => (
                    <span
                      key={skill}
                      className="bg-white text-black px-3 py-1 rounded-full font-medium shadow-sm transition-transform transform hover:scale-110"
                    >
                      {skill} ✅
                    </span>
                  )) : <span className="text-gray-600">No matched skills 😅</span>}
                </div>
                <div className="text-black font-medium mb-2">Recommended Courses 📚:</div>
                <ul className="list-disc list-inside text-black mb-2">
                  {c.recommended_courses.map(course => <li key={course}>✨ {course}</li>)}
                </ul>
                {idx === 0 && <div className="text-yellow-700 font-bold mt-2">🏆 Top Choice!</div>}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
