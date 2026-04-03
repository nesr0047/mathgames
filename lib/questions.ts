export const EMOJI_SET = ["🍎", "🐣", "🌟", "🦋", "🐸", "🍪", "🚗", "🎈"];

export type Operation = "add" | "subtract";

export interface Question {
  type: Operation;
  a: number;
  b: number;
  answer: number;
  emoji: string;
}

export function generateQuestion(): Question {
  const type: Operation = Math.random() < 0.5 ? "add" : "subtract";
  const emoji = EMOJI_SET[Math.floor(Math.random() * EMOJI_SET.length)];

  let a: number, b: number, answer: number;

  if (type === "add") {
    a = Math.floor(Math.random() * 9) + 1; // 1–9
    b = Math.floor(Math.random() * (10 - a)) + 1; // ensures a+b ≤ 10
    answer = a + b;
  } else {
    a = Math.floor(Math.random() * 9) + 2; // 2–10
    b = Math.floor(Math.random() * (a - 1)) + 1; // 1 to a-1, ensures answer ≥ 1
    answer = a - b;
  }

  return { type, a, b, answer, emoji };
}
