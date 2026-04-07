import type { TimelineEvent } from "@/lib/content";

type TimelineProps = {
  events: TimelineEvent[];
};

export function Timeline({ events }: TimelineProps) {
  return (
    <ol className="relative space-y-8">
      <div className="timeline-line absolute left-[9px] top-2 h-[calc(100%-1rem)] w-[2px]" />
      {events.map((event) => (
        <li key={event.year + event.title} className="relative pl-10">
          <span className="absolute left-0 top-1.5 h-5 w-5 rounded-full border border-[#f8c44f]/60 bg-[#0d1f4b]" />
          <p className="text-xs uppercase tracking-[0.18em] text-[#f8c44f]">{event.year}</p>
          <h3 className="mt-1 text-xl font-semibold text-[#f5f0e6]">{event.title}</h3>
          <p className="mt-2 text-[#cfd6ec]">{event.description}</p>
        </li>
      ))}
    </ol>
  );
}
