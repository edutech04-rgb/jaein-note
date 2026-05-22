"use client";

export type Subject = "국어" | "영어" | "수학" | "과학" | "역사";

const SUBJECTS: { label: Subject; emoji: string }[] = [
  { label: "국어", emoji: "📖" },
  { label: "영어", emoji: "🌍" },
  { label: "수학", emoji: "📐" },
  { label: "과학", emoji: "🔬" },
  { label: "역사", emoji: "🏛️" },
];

interface Props {
  selected: Subject | null;
  onSelect: (subject: Subject) => void;
}

export default function SubjectSelector({ selected, onSelect }: Props) {
  return (
    <div>
      <p className="text-sm font-bold text-blue-100 mb-3 tracking-wide uppercase">과목 선택</p>
      <div className="flex flex-wrap gap-3">
        {SUBJECTS.map(({ label, emoji }) => (
          <button
            key={label}
            onClick={() => onSelect(label)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm transition-all duration-200 ${
              selected === label
                ? "bg-white text-blue-700 shadow-lg scale-105 ring-2 ring-white/60"
                : "bg-white/15 text-white border-2 border-white/30 hover:bg-white/25 hover:border-white/50"
            }`}
          >
            <span>{emoji}</span>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
