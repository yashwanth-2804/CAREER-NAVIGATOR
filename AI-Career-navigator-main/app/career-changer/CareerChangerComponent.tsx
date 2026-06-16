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

export default function CareerChanger() {
  const [personalInfo, setPersonalInfo] = useState({ name: "", skills: "", interests: "", currentDomain: "" });
  const [gpa, setGpa] = useState("");
  const [infoSubmitted, setInfoSubmitted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [domain: string]: number }>({});
  const [dataset, setDataset] = useState<CareerData[]>([]);
  const [highlightedDomains, setHighlightedDomains] = useState<string[]>([]);
  const [domainSelectionVisible, setDomainSelectionVisible] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState("");

  const questions: Question[] = [
    { question: "Do you enjoy exploring data insights? 🔍📊", domain: "Data Science" },
    { question: "Do you enjoy building reliable software systems? 💻", domain: "Software Engineering" },
    { question: "Do you like creating stunning UI designs? 🎨", domain: "UI/UX Design" },
    { question: "Do you enjoy cloud computing & DevOps tasks? ☁️", domain: "Cloud & DevOps" },
    { question: "Are you fascinated by AI and Machine Learning? 🤖", domain: "AI/ML" },
    { question: "Do you enjoy developing interactive websites? 🌐", domain: "Web Development" },
    { question: "Do you like building mobile applications? 📱", domain: "Mobile Development" },
    { question: "Do you enjoy optimizing system performance? ⚙️", domain: "Backend/Systems" },
    { question: "Do you like experimenting with tech innovations? 💡", domain: "AI/ML" },
    { question: "Do you enjoy prototyping and design thinking? ✏️", domain: "UI/UX Design" }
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

    const topDomains = scored.filter(s => s.score > 0).map(s => s.career.domain);
    setHighlightedDomains(topDomains);
    setDomainSelectionVisible(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 py-10 px-4 relative overflow-hidden">
      
      {/* Floating emojis */}
      <div className="absolute top-10 left-10 text-4xl animate-bounce text-blue-300">🤖</div>
      <div className="absolute bottom-20 right-12 text-4xl animate-spin text-purple-300">📊</div>
      <div className="absolute top-1/2 right-16 text-5xl animate-pulse text-pink-300">✨</div>
      <div className="absolute bottom-1/4 left-20 text-3xl animate-spin-slow text-green-300">🖥️</div>
      <div className="absolute top-1/5 right-1/4 text-3xl animate-bounce-slow text-teal-300">💡</div>

      {/* Personal Info Form */}
      {!infoSubmitted && (
        <div className="max-w-xl mx-auto bg-white p-8 rounded-3xl shadow-xl z-10 animate-fadeIn">
          <h1 className="text-4xl font-bold mb-6 text-center text-black">📝 Career Changer Info</h1>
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
              placeholder="Current Domain"
              className="border p-3 rounded w-full text-black focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={personalInfo.currentDomain}
              onChange={e => setPersonalInfo({ ...personalInfo, currentDomain: e.target.value })}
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
      {infoSubmitted && !domainSelectionVisible && (
        <div className="max-w-xl mx-auto bg-white p-8 rounded-3xl shadow-xl mt-6 z-10 animate-fadeIn">
          <h1 className="text-3xl font-bold mb-4 text-center text-black">💡 Mini Career Test</h1>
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

      {/* Domain Selection */}
      {domainSelectionVisible && !selectedDomain && (
        <div className="max-w-xl mx-auto mt-8 bg-white p-8 rounded-3xl shadow-xl z-10 animate-fadeIn">
          <h1 className="text-3xl font-bold mb-6 text-center text-black">🎯 Choose Domain to Switch Into</h1>
          <div className="flex flex-col gap-4">
            {dataset.map(c => (
              <button
                key={c.career_id}
                onClick={() => setSelectedDomain(c.domain)}
                className={`p-4 rounded-2xl font-bold shadow hover:scale-105 transition transform ${domainColors[c.domain]} text-black flex justify-between`}
              >
                <span>{domainEmojis[c.domain]} {c.career_name}</span>
                {highlightedDomains.includes(c.domain) && <span className="text-yellow-600 font-bold">✨ Recommended!</span>}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Selected Domain Details */}
      {selectedDomain && (
        <div className="max-w-xl mx-auto mt-8 z-10">
          <h1 className="text-3xl font-bold mb-4 text-center text-black">✨ Resources & Skills for {selectedDomain}</h1>
          {dataset
            .filter(c => c.domain === selectedDomain)
            .map(c => (
              <div
                key={c.career_id}
                className={`p-6 border rounded-3xl mb-6 shadow-xl ${domainColors[c.domain]} animate-fadeIn`}
              >
                <div className="text-2xl font-bold mb-2 text-black">
                  {domainEmojis[c.domain]} {c.career_name} 🎯
                </div>
                <div className="text-black mb-2 font-medium">Domain: {c.domain} 💡</div>
                <div className="text-black font-medium mb-2">Skills to Master 🛠️:</div>
                <div className="flex flex-wrap gap-2 mb-2">
                  {c.skills_required.map(skill => (
                    <span
                      key={skill}
                      className="bg-white text-black px-3 py-1 rounded-full font-medium shadow-sm transition-transform transform hover:scale-110"
                    >
                      {skill} 🔹
                    </span>
                  ))}
                </div>
                <div className="text-black font-medium mb-2">Recommended Courses 📚:</div>
                <ul className="list-disc list-inside text-black mb-2">
                  {c.recommended_courses.map(course => <li key={course}>✨ {course}</li>)}
                </ul>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
