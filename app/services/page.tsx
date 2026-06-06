import type { Metadata } from "next";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Transportation coordination, onsite shredding coordination, recycling coordination, and landfill diversion planning for retired wind turbine blades.",
  alternates: {
    canonical: "/services"
  }
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Wind turbine blade logistics coordination, without asset ownership claims"
      >
        WindCycle Logistics coordinates blade end-of-life projects through
        qualified partners. The company does not own trucking assets, trailers,
        shredding equipment, or recycling facilities.
      </PageHeader>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Coordination scope"
              title="Four workstreams connected under one project plan"
            >
              Each engagement is shaped around the site, material volumes,
              decommissioning schedule, landfill constraints, and available
              recycling pathways.
            </SectionHeading>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {services.map((service, index) => (
              <Reveal delay={index * 0.04} key={service.title}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-wind-ice py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <Reveal>
              <div className="rounded-lg border border-wind-line bg-white p-6 shadow-soft">
                <div className="flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-wind-ice text-wind-blue">
                    <AlertTriangle aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <div>
                    <h2 className="text-2xl font-bold text-wind-navy">
                      Qualified partner model
                    </h2>
                    <p className="mt-3 leading-7 text-slate-600">
                      WindCycle serves as a project management and coordination
                      partner. Transportation, shredding, processing, and
                      recycling services are performed by independent qualified
                      partners selected for the project scope.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  "Stakeholder alignment",
                  "Schedule and site readiness",
                  "Partner scope coordination",
                  "Diversion pathway evaluation",
                  "Landfill interface planning",
                  "Closeout documentation support"
                ].map((item) => (
                  <div
                    className="flex min-h-20 gap-3 rounded-lg border border-wind-line bg-white p-4 shadow-line"
                    key={item}
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-wind-green"
                    />
                    <span className="font-semibold text-slate-800">{item}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
