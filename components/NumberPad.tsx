"use client";

interface Props {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

const DIGITS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

export default function NumberPad({ value, onChange, onSubmit }: Props) {
  const handleDigit = (d: string) => {
    if (value.length >= 2) return; // max 2 digits (answers 0–10)
    onChange(value + d);
  };

  const handleBackspace = () => {
    onChange(value.slice(0, -1));
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Current answer display */}
      <div className="w-32 h-16 flex items-center justify-center rounded-2xl bg-white border-4 border-purple-300 text-5xl font-black text-purple-700">
        {value || <span className="text-gray-300">?</span>}
      </div>

      {/* Digit grid */}
      <div className="grid grid-cols-3 gap-3">
        {DIGITS.map((d) => (
          <button
            key={d}
            onClick={() => handleDigit(d)}
            className="w-16 h-16 rounded-full bg-yellow-300 hover:bg-yellow-400 active:scale-95 text-3xl font-black text-gray-800 shadow-md transition-all"
          >
            {d}
          </button>
        ))}

        {/* Backspace */}
        <button
          onClick={handleBackspace}
          disabled={value.length === 0}
          className="w-16 h-16 rounded-full bg-pink-200 hover:bg-pink-300 active:scale-95 text-2xl font-bold text-gray-700 shadow-md transition-all disabled:opacity-40"
        >
          ⌫
        </button>
      </div>

      {/* Submit button */}
      <button
        onClick={onSubmit}
        disabled={value === ""}
        className="mt-2 px-8 py-4 rounded-2xl bg-green-400 hover:bg-green-500 active:scale-95 text-2xl font-black text-white shadow-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Check ✓
      </button>
    </div>
  );
}
