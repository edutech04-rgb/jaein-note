"use client";

const COUNTS = [3, 5, 10, 15, 20];

interface Props {
  count: number;
  onCountChange: (count: number) => void;
}

export default function ProblemCountSelector({ count, onCountChange }: Props) {
  return (
    <div>
      <p className="text-sm font-bold text-blue-100 mb-3 tracking-wide uppercase">생성할 문제 수</p>
      <div className="flex gap-2">
        {COUNTS.map((n) => (
          <button
            key={n}
            onClick={() => onCountChange(n)}
            className={`w-13 h-12 px-3 rounded-xl font-bold text-sm transition-all duration-200 ${
              count === n
                ? "bg-white text-blue-700 shadow-lg scale-105"
                : "bg-white/15 text-white border-2 border-white/30 hover:bg-white/25 hover:border-white/50"
            }`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
