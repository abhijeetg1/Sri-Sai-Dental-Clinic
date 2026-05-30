import { GraduationCap, Stethoscope, Clock } from "lucide-react";
import TiltWrapper from "./TiltWrapper";

interface DoctorCardProps {
  doctor: {
    id: number;
    name: string;
    qualification: string;
    specialization: string;
    experience: string;
    bio: string;
  };
}

export default function DoctorCard({ doctor }: DoctorCardProps) {
  const initials = doctor.name
    .replace("Dr. ", "")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const bgColors = ["from-sky-400 to-cyan-500", "from-teal-400 to-cyan-600", "from-indigo-400 to-sky-500"];
  const bg = bgColors[(doctor.id - 1) % bgColors.length];

  return (
    <TiltWrapper className="h-full">
      <div className="bg-white rounded-[12px] border border-[#E2E8F0] shadow-sm overflow-hidden card-hover transition-all duration-300 h-full">
        {/* Avatar area */}
        <div className={`bg-gradient-to-br ${bg} h-48 flex items-center justify-center`}>
        <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-4 border-white/40">
          <span className="text-3xl font-bold text-white" style={{ fontFamily: "var(--font-playfair)" }}>
            {initials}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3
          style={{ fontFamily: "var(--font-playfair)" }}
          className="text-xl font-bold text-[#0F172A] mb-1"
        >
          {doctor.name}
        </h3>

        <div className="space-y-1.5 mb-4">
          <div className="flex items-center gap-2 text-sm text-[#64748B]">
            <GraduationCap className="w-4 h-4 text-[#0EA5E9]" />
            <span>{doctor.qualification}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#64748B]">
            <Stethoscope className="w-4 h-4 text-[#0EA5E9]" />
            <span>{doctor.specialization}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#64748B]">
            <Clock className="w-4 h-4 text-[#0EA5E9]" />
            <span>{doctor.experience} Experience</span>
          </div>
        </div>

        <p className="text-sm text-[#64748B] leading-relaxed">{doctor.bio}</p>
      </div>
    </div>
  </TiltWrapper>
  );
}
