import StarRating from "./StarRating";
import { Quote } from "lucide-react";

interface ReviewCardProps {
  review: {
    id: number;
    name: string;
    rating: number;
    text: string;
    date: string;
    treatment?: string;
  };
}

export default function ReviewCard({ review }: ReviewCardProps) {
  const initials = review.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const colors = [
    "bg-sky-100 text-sky-700",
    "bg-teal-100 text-teal-700",
    "bg-indigo-100 text-indigo-700",
    "bg-rose-100 text-rose-700",
    "bg-purple-100 text-purple-700",
    "bg-amber-100 text-amber-700",
  ];
  const colorClass = colors[review.id % colors.length];

  return (
    <div className="bg-white rounded-[12px] border border-[#E2E8F0] shadow-sm p-6 flex flex-col gap-4 min-w-[300px] max-w-[340px] flex-shrink-0 card-hover">
      <Quote className="w-6 h-6 text-[#0EA5E9] opacity-60" />

      <p className="text-[#374151] text-sm leading-relaxed flex-1">{review.text}</p>

      <div className="space-y-1">
        <StarRating rating={review.rating} size="sm" />
        {review.treatment && (
          <span className="inline-block text-xs bg-[#F0F9FF] text-[#0EA5E9] px-2 py-0.5 rounded-full font-medium">
            {review.treatment}
          </span>
        )}
      </div>

      <div className="flex items-center gap-3 pt-2 border-t border-[#F1F5F9]">
        <div
          className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold ${colorClass}`}
        >
          {initials}
        </div>
        <div>
          <p className="font-semibold text-[#0F172A] text-sm">{review.name}</p>
          <p className="text-xs text-[#94A3B8]">{review.date}</p>
        </div>
      </div>
    </div>
  );
}
