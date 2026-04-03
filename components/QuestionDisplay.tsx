import { Question } from "@/lib/questions";

interface Props {
  question: Question;
}

export default function QuestionDisplay({ question }: Props) {
  const { type, a, b, emoji } = question;
  const operator = type === "add" ? "+" : "−";

  return (
    <div className="flex flex-col items-center gap-4 py-4">
      {/* Top operand */}
      <div className="flex flex-wrap justify-center gap-1 max-w-xs">
        {Array.from({ length: a }).map((_, i) => (
          <span key={i} className="text-5xl leading-tight select-none">
            {emoji}
          </span>
        ))}
      </div>

      {/* Operator */}
      <div className="text-6xl font-black text-purple-600 leading-none">
        {operator}
      </div>

      {/* Bottom operand */}
      <div className="flex flex-wrap justify-center gap-1 max-w-xs">
        {Array.from({ length: b }).map((_, i) => (
          <span key={i} className="text-5xl leading-tight select-none">
            {emoji}
          </span>
        ))}
      </div>

      {/* Equals */}
      <div className="text-6xl font-black text-gray-700 leading-none">= ?</div>
    </div>
  );
}
