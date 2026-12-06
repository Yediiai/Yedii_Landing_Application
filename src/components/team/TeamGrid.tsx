import { TEAM_MEMBERS } from "@/data/team";
import { TeamMemberCard } from "./TeamMemberCard";

export function TeamGrid() {
  return (
    <section className="pb-16 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TEAM_MEMBERS.map((member) => (
          <TeamMemberCard key={member.id} member={member} />
        ))}
      </div>
    </section>
  );
}
