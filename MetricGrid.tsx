import { placeholderMetrics } from "@/lib/site";
import { Reveal } from "@/components/Reveal";

export function MetricGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {placeholderMetrics.map((metric, index) => (
        <Reveal delay={index * 0.04} key={metric.label}>
          <div className="h-full rounded-lg border border-wind-line bg-white p-6 shadow-soft">
            <p className="text-4xl font-bold text-wind-blue">{metric.value}</p>
            <h3 className="mt-4 text-base font-bold text-wind-navy">{metric.label}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{metric.note}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
