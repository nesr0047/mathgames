"use client";

import { useState, useEffect, useCallback } from "react";
import { generateQuestion, Question } from "@/lib/questions";
import QuestionDisplay from "./QuestionDisplay";
import NumberPad from "./NumberPad";
import HintDisplay from "./HintDisplay";
import FeedbackBanner from "./FeedbackBanner";

type GameState = "question" | "correct" | "wrong";

export default function MathGame() {
  const [question, setQuestion] = useState<Question>(() => generateQuestion());
  const [input, setInput] = useState("");
  const [gameState, setGameState] = useState<GameState>("question");
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const nextQuestion = useCallback(() => {
    setQuestion(generateQuestion());
    setInput("");
    setGameState("question");
    setShowHint(false);
  }, []);

  // Auto-advance after correct answer
  useEffect(() => {
    if (gameState === "correct") {
      const t = setTimeout(nextQuestion, 1500);
      return () => clearTimeout(t);
    }
  }, [gameState, nextQuestion]);

  const handleSubmit = () => {
    if (input === "") return;
    const guess = parseInt(input, 10);
    const isCorrect = guess === question.answer;

    setScore((s) => ({
      correct: s.correct + (isCorrect ? 1 : 0),
      total: s.total + 1,
    }));

    if (isCorrect) {
      setGameState("correct");
    } else {
      setGameState("wrong");
      setInput("");
    }
  };

  const handleTryAgain = () => {
    setGameState("question");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-100 via-pink-50 to-blue-100 flex flex-col items-center px-4 py-6">
      {/* Header / Score */}
      <div className="w-full max-w-md mb-6">
        <div className="flex items-center justify-between bg-white rounded-2xl px-5 py-3 shadow-md">
          <h1 className="text-2xl font-black text-purple-700">Math Fun! 🧮</h1>
          <div className="text-right">
            <p className="text-sm text-gray-500 font-semibold">Score</p>
            <p className="text-2xl font-black text-green-600">
              {score.correct}
              <span className="text-gray-400 text-lg">/{score.total}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Main card */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-6 flex flex-col items-center gap-6">
        {/* Question */}
        <QuestionDisplay question={question} />

        {/* Feedback banner */}
        {gameState !== "question" && (
          <FeedbackBanner status={gameState} />
        )}

        {/* Hint */}
        {showHint && gameState !== "correct" && (
          <HintDisplay question={question} />
        )}

        {/* Number pad (shown when not correct) */}
        {gameState !== "correct" && (
          <>
            <NumberPad
              value={input}
              onChange={setInput}
              onSubmit={handleSubmit}
            />

            <div className="flex gap-3 mt-2">
              {gameState === "wrong" && (
                <button
                  onClick={handleTryAgain}
                  className="px-5 py-2 rounded-xl bg-purple-200 hover:bg-purple-300 text-purple-800 font-bold text-base transition-all"
                >
                  Try again 🔄
                </button>
              )}
              <button
                onClick={() => setShowHint((h) => !h)}
                className={`px-5 py-2 rounded-xl font-bold text-base transition-all ${
                  showHint
                    ? "bg-amber-300 hover:bg-amber-400 text-amber-900"
                    : "bg-amber-100 hover:bg-amber-200 text-amber-800"
                } ${gameState === "wrong" ? "ring-2 ring-amber-400" : ""}`}
              >
                {showHint ? "Hide hint 💡" : "Need a hint? 💡"}
              </button>
            </div>
          </>
        )}

        {gameState === "correct" && (
          <p className="text-gray-400 text-sm animate-pulse">
            Next question coming…
          </p>
        )}
      </div>
    </div>
  );
}
