import { agentStats, gbpReviews } from "@/lib/site-config";

export default function StatsBand() {
  const stats = [
    { value: `Since ${agentStats.servingSince}`, label: "Licensed in Nevada" },
    { value: "BHHS Nevada", label: "Brokerage" },
    { value: `${gbpReviews.ratingValue}.0★`, label: "Google rating" },
  ];

  return (
    <section className="bg-ink py-10 md:py-12" aria-label="Agent credentials">
      <div className="container mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-3xl text-terracotta-light md:text-4xl">{stat.value}</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
