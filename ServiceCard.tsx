import { CheckCircle2 } from "lucide-react";
import type { Service } from "@/lib/site";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <article className="rounded-lg border border-wind-line bg-white p-6 shadow-soft">
      <div className="flex h-12 w-12 items-center justify-center rounded-md bg-wind-ice text-wind-blue">
        <Icon aria-hidden="true" className="h-6 w-6" />
      </div>
      <h3 className="mt-5 text-xl font-bold text-wind-navy">{service.title}</h3>
      <p className="mt-3 leading-7 text-slate-600">{service.description}</p>
      <ul className="mt-5 grid gap-3">
        {service.details.map((detail) => (
          <li className="flex gap-3 text-sm leading-6 text-slate-700" key={detail}>
            <CheckCircle2
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-wind-green"
            />
            <span>{detail}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
