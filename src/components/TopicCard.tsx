import Link from "next/link";
import type { Topic } from "@/config/topics";

interface TopicCardProps {
  topic: Topic;
  accentColor: string;
}

export default function TopicCard({ topic, accentColor }: TopicCardProps) {
  return (
    <Link href={`/topics/${topic.slug}`} className="group block">
      <div
        className="relative overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.03] p-5 transition-all duration-300 hover:border-white/[0.12] hover:bg-white/[0.06] hover:shadow-lg hover:-translate-y-0.5"
        style={{
          boxShadow: `0 0 0 0 ${accentColor}00`,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = `0 4px 24px -4px ${accentColor}30`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = `0 0 0 0 ${accentColor}00`;
        }}
      >
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${accentColor}08, transparent 70%)`,
          }}
        />

        <div className="relative z-10">
          <div className="mb-3 flex items-center gap-3">
            <span className="text-2xl">{topic.icon}</span>
            <h3 className="text-lg font-semibold text-white/90 transition-colors group-hover:text-white">
              {topic.title}
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-white/40 transition-colors group-hover:text-white/60">
            {topic.description}
          </p>
        </div>

        <div
          className="absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-500 group-hover:w-full"
          style={{ background: `linear-gradient(90deg, ${accentColor}, transparent)` }}
        />
      </div>
    </Link>
  );
}
