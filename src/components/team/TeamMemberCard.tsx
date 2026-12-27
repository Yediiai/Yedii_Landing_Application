import { Server, Layout, CloudCog, PenTool, ShieldCheck, CheckCircle2 } from "lucide-react";
import type { TeamMember } from "@/data/team";

interface TeamMemberCardProps {
  member: TeamMember;
}

const ROLE_ICON = {
  server: Server,
  layout: Layout,
  cloud: CloudCog,
  palette: PenTool,
  shield: ShieldCheck,
} as const;

export function TeamMemberCard({ member }: TeamMemberCardProps) {
  const Icon = ROLE_ICON[member.iconName];

  const cardContent = (
    <>
      <div>
        {/* Top Row: Monogram + Badge */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="w-14 h-14 bg-[#141C2E] text-white flex items-center justify-center font-bold text-lg tracking-tight shrink-0">
            {member.initials}
          </div>

          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#E8E9EC] text-[11px] font-semibold text-[#141C2E] uppercase tracking-wider">
            <Icon className="w-3.5 h-3.5 text-[#141C2E]" />
            <span>{member.accentBadge}</span>
          </span>
        </div>

        {/* Name & Role */}
        <h2 className="text-xl font-bold tracking-tight text-[#141C2E]">
          {member.name}
        </h2>
        <p className="mt-1 text-sm font-semibold text-[#565C66]">
          {member.role}
        </p>

        {/* Bio */}
        <p className="mt-4 text-sm text-[#565C66] leading-relaxed">
          {member.bio}
        </p>
      </div>

      {/* Ownership Highlights */}
      <div className="mt-6 pt-5 border-t border-[#F0F1F3] space-y-2">
        <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#8A9099]">
          Core Focus
        </div>
        <ul className="space-y-1.5">
          {member.highlights.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 text-xs font-medium text-[#141C2E]"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#141C2E] shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );

  const cardClassName =
    "bg-white border border-[#E8E9EC] p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:border-[#141C2E] shadow-2xs hover:shadow-md";

  if (member.linkedinUrl) {
    return (
      <a
        href={member.linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${cardClassName} cursor-pointer block`}
      >
        {cardContent}
      </a>
    );
  }

  return <article className={cardClassName}>{cardContent}</article>;
}
