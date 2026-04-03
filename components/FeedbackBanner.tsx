interface Props {
  status: "correct" | "wrong";
}

export default function FeedbackBanner({ status }: Props) {
  if (status === "correct") {
    return (
      <div className="animate-bounce-in rounded-2xl bg-green-100 border-4 border-green-400 p-6 text-center">
        <div className="text-6xl mb-2">🎉</div>
        <p className="text-3xl font-black text-green-700">Amazing!</p>
        <p className="text-xl text-green-600">You got it!</p>
      </div>
    );
  }

  return (
    <div className="animate-shake rounded-2xl bg-red-50 border-4 border-red-300 p-6 text-center">
      <div className="text-6xl mb-2">😢</div>
      <p className="text-3xl font-black text-red-600">Try again!</p>
      <p className="text-xl text-red-500">You can do it!</p>
    </div>
  );
}
