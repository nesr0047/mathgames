import { Question } from "@/lib/questions";

interface Props {
  question: Question;
}

export default function HintDisplay({ question }: Props) {
  const { type, a, b, emoji } = question;

  if (type === "add") {
    return (
      <div className="rounded-2xl bg-blue-50 border-2 border-blue-200 p-4 text-center space-y-2">
        <p className="text-lg font-bold text-blue-700">Count them all! 👇</p>
        <div className="flex flex-wrap justify-center gap-1">
          {Array.from({ length: a }).map((_, i) => (
            <span key={`a-${i}`} className="text-4xl">
              {emoji}
            </span>
          ))}
          <span className="text-4xl font-black text-blue-600 mx-1">+</span>
          {Array.from({ length: b }).map((_, i) => (
            <span key={`b-${i}`} className="text-4xl">
              {emoji}
            </span>
          ))}
        </div>
        <p className="text-base text-blue-600">
          Count all the {emoji} together!
        </p>
      </div>
    );
  }

  // Subtraction hint: show all `a` emojis, then cross out last `b`
  return (
    <div className="rounded-2xl bg-orange-50 border-2 border-orange-200 p-4 text-center space-y-2">
      <p className="text-lg font-bold text-orange-700">
        Cross out {b}! What's left? 👇
      </p>
      <div className="flex flex-wrap justify-center gap-1">
        {Array.from({ length: a }).map((_, i) => (
          <span
            key={i}
            className={`text-4xl transition-all ${
              i >= a - b ? "opacity-25 line-through" : ""
            }`}
          >
            {emoji}
          </span>
        ))}
      </div>
      <p className="text-base text-orange-600">
        Count the ones that aren&apos;t crossed out!
      </p>
    </div>
  );
}
