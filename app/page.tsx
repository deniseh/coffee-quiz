"use client";

import { useState } from "react";
import Image from "next/image";

type Personality =
  | "Bold Adventurer"
  | "Cozy Classic"
  | "Sweet Enthusiast"
  | "Night Owl"
  | "Health Nut"
  | "Practical Pragmatist";

interface Answer {
  emoji: string;
  text: string;
  personality: Personality;
}

interface Question {
  question: string;
  answers: Answer[];
}

const personalities: Record<
  Personality,
  { coffee: string; tagline: string; image: string }
> = {
  "Bold Adventurer": {
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    image: "/bold-adventurer.jpg",
  },
  "Cozy Classic": {
    coffee: "Medium Roast Drip",
    tagline: "Comfort in every cup",
    image: "/cozy-classic.jpg",
  },
  "Sweet Enthusiast": {
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter",
    image: "/sweet-enthusiast.jpg",
  },
  "Night Owl": {
    coffee: "Red Eye (coffee + espresso shot)",
    tagline: "Sleep is optional",
    image: "/night-owl.jpg",
  },
  "Health Nut": {
    coffee: "Oat Milk Americano",
    tagline: "Wellness in every sip",
    image: "/health-nut.jpg",
  },
  "Practical Pragmatist": {
    coffee: "Large Drip, Whatever's Fresh",
    tagline: "Just make it work",
    image: "/practical-pragmatist.jpg",
  },
};

const questions: Question[] = [
  {
    question: "Your ideal weekend morning looks like...",
    answers: [
      { emoji: "🌄", text: "Sunrise hike followed by a big breakfast", personality: "Bold Adventurer" },
      { emoji: "🛋️", text: "Sleeping in with a cozy blanket and your favorite show", personality: "Cozy Classic" },
      { emoji: "🧁", text: "Brunch at the cutest cafe you can find", personality: "Sweet Enthusiast" },
      { emoji: "🌙", text: "You're just going to bed, actually", personality: "Night Owl" },
      { emoji: "🧘", text: "Farmers market and a yoga class", personality: "Health Nut" },
      { emoji: "✅", text: "Whatever needs to get done - errands first!", personality: "Practical Pragmatist" },
    ],
  },
  {
    question: "You're planning a vacation. What's your style?",
    answers: [
      { emoji: "🏔️", text: "Backpacking through somewhere you've never been", personality: "Bold Adventurer" },
      { emoji: "🏡", text: "Cabin in the mountains with books and a fireplace", personality: "Cozy Classic" },
      { emoji: "🏖️", text: "All-inclusive resort with fancy cocktails", personality: "Sweet Enthusiast" },
      { emoji: "🌃", text: "City trip - nightlife, late dinners, street food", personality: "Night Owl" },
      { emoji: "🥾", text: "Wellness retreat with hiking and meditation", personality: "Health Nut" },
      { emoji: "📋", text: "Itinerary planned down to the hour", personality: "Practical Pragmatist" },
    ],
  },
  {
    question: "What's your go-to comfort food?",
    answers: [
      { emoji: "🌶️", text: "Something spicy - the hotter the better", personality: "Bold Adventurer" },
      { emoji: "🍝", text: "Mac and cheese or homemade soup", personality: "Cozy Classic" },
      { emoji: "🍰", text: "Dessert first, always", personality: "Sweet Enthusiast" },
      { emoji: "🍕", text: "Late-night pizza or ramen at 2am", personality: "Night Owl" },
      { emoji: "🥗", text: "A really good grain bowl", personality: "Health Nut" },
      { emoji: "🥪", text: "Whatever's fast and filling", personality: "Practical Pragmatist" },
    ],
  },
  {
    question: "It's Friday night. You're most likely...",
    answers: [
      { emoji: "🎸", text: "Trying that new restaurant or bar everyone's talking about", personality: "Bold Adventurer" },
      { emoji: "🎬", text: "Movie night on the couch - pajamas by 8pm", personality: "Cozy Classic" },
      { emoji: "🍷", text: "Wine and dessert with your closest friends", personality: "Sweet Enthusiast" },
      { emoji: "💻", text: "Deep into a project or binge - who's counting hours?", personality: "Night Owl" },
      { emoji: "🏃", text: "Getting a workout in before a chill evening", personality: "Health Nut" },
      { emoji: "📝", text: "Prepping for a productive weekend", personality: "Practical Pragmatist" },
    ],
  },
  {
    question: "Pick a superpower:",
    answers: [
      { emoji: "⚡", text: "Super strength - go big or go home", personality: "Bold Adventurer" },
      { emoji: "⏰", text: "Time travel - relive your favorite memories", personality: "Cozy Classic" },
      { emoji: "✨", text: "Making anyone smile instantly", personality: "Sweet Enthusiast" },
      { emoji: "👻", text: "Invisibility - perfect for night missions", personality: "Night Owl" },
      { emoji: "🌱", text: "Healing powers - for yourself and others", personality: "Health Nut" },
      { emoji: "🧠", text: "Super intelligence - solve any problem", personality: "Practical Pragmatist" },
    ],
  },
  {
    question: "How's your desk/workspace right now?",
    answers: [
      { emoji: "🗺️", text: "Covered in sticky notes, ideas, and half-finished projects", personality: "Bold Adventurer" },
      { emoji: "🕯️", text: "Cozy setup with a candle and a plant", personality: "Cozy Classic" },
      { emoji: "🎨", text: "Decorated and aesthetic - it has to look good", personality: "Sweet Enthusiast" },
      { emoji: "🌑", text: "Lamp on, curtains drawn - could be any time of day", personality: "Night Owl" },
      { emoji: "🪴", text: "Standing desk with a water bottle and natural light", personality: "Health Nut" },
      { emoji: "📁", text: "Clean, organized, everything in its place", personality: "Practical Pragmatist" },
    ],
  },
  {
    question: "Pick a way to spend a rainy day:",
    answers: [
      { emoji: "📖", text: "Plan your next adventure or learn something new", personality: "Bold Adventurer" },
      { emoji: "☕", text: "Tea, blankets, and a good book", personality: "Cozy Classic" },
      { emoji: "🍪", text: "Bake something delicious", personality: "Sweet Enthusiast" },
      { emoji: "🎮", text: "Game or create until the sun comes up (or doesn't)", personality: "Night Owl" },
      { emoji: "🧘‍♀️", text: "Stretch, journal, and make a nourishing meal", personality: "Health Nut" },
      { emoji: "🧹", text: "Perfect day to organize and get things done", personality: "Practical Pragmatist" },
    ],
  },
];

function getResult(answers: Personality[]): Personality {
  const counts: Partial<Record<Personality, number>> = {};
  let maxCount = 0;
  let winner: Personality = answers[0];

  for (const answer of answers) {
    counts[answer] = (counts[answer] || 0) + 1;
    if (counts[answer]! > maxCount) {
      maxCount = counts[answer]!;
      winner = answer;
    }
  }

  return winner;
}

export default function Home() {
  const [screen, setScreen] = useState<"start" | "quiz" | "result">("start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Personality[]>([]);
  const [result, setResult] = useState<Personality | null>(null);

  const handleStart = () => {
    setScreen("quiz");
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  };

  const handleAnswer = (personality: Personality) => {
    const newAnswers = [...answers, personality];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const winner = getResult(newAnswers);
      setResult(winner);
      setScreen("result");
    }
  };

  const handleRetake = () => {
    setScreen("start");
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <div className="gradient-bg min-h-screen flex items-center justify-center p-4 font-sans">
      <div className="bg-white rounded-[30px] shadow-2xl w-full max-w-2xl p-8 md:p-12">
        {screen === "start" && (
          <div className="fade-in text-center">
            <div className="text-6xl mb-6">☕</div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
              What&apos;s Your Coffee Personality?
            </h1>
            <p className="text-lg text-gray-500 mb-8">
              Answer 7 fun questions to discover your perfect brew!
            </p>
            <button
              onClick={handleStart}
              className="answer-btn bg-gradient-to-r from-pink-500 to-orange-400 text-white font-bold text-lg px-10 py-4 rounded-full cursor-pointer"
            >
              Start Quiz
            </button>
          </div>
        )}

        {screen === "quiz" && (
          <div className="fade-in" key={currentQuestion}>
            <div className="flex justify-center gap-2 mb-8">
              {questions.map((_, i) => (
                <div
                  key={i}
                  className={`dot ${
                    i < currentQuestion
                      ? "completed"
                      : i === currentQuestion
                      ? "active"
                      : ""
                  }`}
                />
              ))}
            </div>

            <p className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-2 text-center">
              Question {currentQuestion + 1} of {questions.length}
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800 mb-8 text-center">
              {questions[currentQuestion].question}
            </h2>

            <div className="flex flex-col gap-3">
              {questions[currentQuestion].answers.map((answer, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(answer.personality)}
                  className="answer-btn flex items-center gap-3 w-full text-left bg-gray-50 hover:bg-gray-100 rounded-2xl px-5 py-4 border border-gray-200 cursor-pointer"
                >
                  <span className="text-2xl">{answer.emoji}</span>
                  <span className="text-base font-semibold text-gray-700">
                    {answer.text}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {screen === "result" && result && (
          <div className="fade-in text-center">
            <p className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-2">
              Your Result
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-2">
              You&apos;re a {result}!
            </h2>
            <p className="text-lg text-gray-500 mb-6">
              Your coffee: <span className="font-bold text-gray-700">{personalities[result].coffee}</span>
            </p>

            <div className="relative w-full h-64 md:h-80 mb-6">
              <Image
                src={personalities[result].image}
                alt={personalities[result].coffee}
                fill
                className="result-image"
              />
            </div>

            <p className="text-xl italic text-gray-600 mb-8">
              &ldquo;{personalities[result].tagline}&rdquo;
            </p>

            <button
              onClick={handleRetake}
              className="answer-btn bg-gradient-to-r from-pink-500 to-orange-400 text-white font-bold text-lg px-10 py-4 rounded-full cursor-pointer"
            >
              Retake Quiz
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
