import Image from "next/image";
import { CheckCircle2, MapPinned, Network, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { ProcessFlow } from "@/components/ProcessFlow";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-wind-navy text-white">
        <Image
          alt="Retired wind turbine blade sections staged near a wind farm for recycling coordination"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          fill
          priority
          sizes="100vw"
          src="/images/windcycle-hero.png"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-wind-navy via-wind-navy/82 to-wind-blue/25" />
        <div className="mx-auto flex min-h-[82svh] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <p className="text-sm font-bold uppercase text-wind-green">
              Wind turbine blade disposal and recycling coordination
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-tight text-balance sm:text-5xl lg:text-6xl">
              Coordinating the Future of Wind Turbine Blade Recycling
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100 sm:text-xl">
              WindCycle Logistics helps wind farm operators, utilities, and
              decommissioning contractors coordinate transportation, shredding,
              recycling, and landfill diversion strategies for retired wind
              turbine blades.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" icon="calendar">
                Schedule a Consultation
              </ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                Learn More
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-wind-line bg-white">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-6 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            {
              title: "Coordination partner",
              text: "Project management across owners, contractors, landfills, and qualified vendors.",
              icon: Network
            },
            {
              title: "Wyoming first",
              text: "Initial focus on Wyoming blade decommissioning with a Western U.S. growth path.",
              icon: MapPinned
            },
            {
              title: "Asset-light model",
              text: "No ownership claims over trucking assets, shredding crews, or recycling facilities.",
              icon: ShieldCheck
            }
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div className="flex gap-4" key={item.title}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-wind-ice text-wind-blue">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="font-bold text-wind-navy">{item.title}</h2>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <ProcessFlow />

      <section className="bg-wind-ice py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Core services"
              title="Coordination services for responsible blade end-of-life projects"
            >
              WindCycle organizes the moving pieces around transportation,
              shredding, recycling, and landfill diversion through qualified
              partners.
            </SectionHeading>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <Reveal delay={index * 0.04} key={service.title}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-wind-line shadow-soft">
              <Image
                alt="Composite blade material samples and project planning documents"
                className="h-full w-full object-cover"
                fill
                sizes="(min-width: 1024px) 44vw, 100vw"
                src="/images/material-recovery.png"
              />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-sm font-bold uppercase text-wind-green">
              Practical landfill diversion
            </p>
            <h2 className="mt-3 text-3xl font-bold text-wind-navy sm:text-4xl">
              Built for teams that need a plan, not another vendor list
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Retired blades touch permitting, site access, safety, hauling,
              size reduction, landfill constraints, recycling outlets, and ESG
              reporting. WindCycle keeps those workstreams connected so project
              teams can make defensible decisions.
            </p>
            <ul className="mt-6 grid gap-3">
              {[
                "Clear coordination across stakeholders and qualified partners",
                "Planning support for transportation, shredding, recycling, and landfill diversion",
                "Documentation-minded workflows for owners, utilities, and contractors"
              ].map((item) => (
                <li className="flex gap-3 text-slate-700" key={item}>
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-wind-green"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <ButtonLink className="mt-8" href="/esg-impact">
              ESG Impact
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <section className="bg-wind-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase text-wind-green">
                Ready to scope a blade project?
              </p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Start with constraints, volumes, location, and timing.
              </h2>
              <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-200">
                WindCycle will help identify the coordination path that fits the
                project and the regional partner landscape.
              </p>
            </div>
            <ButtonLink href="/contact" icon="calendar" variant="primary">
              Schedule a Consultation
            </ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
