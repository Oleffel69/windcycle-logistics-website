import type { Metadata } from "next";
import { CircuitBoard, ClipboardList, UsersRound } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "WindCycle Logistics is a Camas, Washington company founded by Owen Leffel and Dylan Thomas to simplify wind turbine blade disposal and recycling coordination.",
  alternates: {
    canonical: "/about"
  }
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Engineering-driven coordination for wind blade end-of-life projects"
      >
        Headquartered in Camas, Washington, WindCycle Logistics helps connect the
        stakeholders required to move retired wind turbine blades from disposal
        challenges toward responsible recovery strategies.
      </PageHeader>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <Reveal>
              <div className="rounded-lg border border-wind-line bg-wind-navy p-8 text-white shadow-soft">
                <p className="text-sm font-bold uppercase text-wind-green">Mission</p>
                <blockquote className="mt-5 text-2xl font-bold leading-snug">
                  To simplify wind turbine blade disposal and expand access to
                  responsible recycling solutions across the United States.
                </blockquote>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="grid gap-5 sm:grid-cols-3">
                {[
                  {
                    title: "Engineering discipline",
                    text: "Decisions are shaped around constraints, data, risk, sequencing, and field realities.",
                    icon: CircuitBoard
                  },
                  {
                    title: "Project coordination",
                    text: "WindCycle focuses on keeping stakeholders, vendors, milestones, and documentation aligned.",
                    icon: ClipboardList
                  },
                  {
                    title: "Partner network",
                    text: "The company coordinates qualified partners instead of claiming asset ownership.",
                    icon: UsersRound
                  }
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <article
                      className="rounded-lg border border-wind-line bg-white p-5 shadow-soft"
                      key={item.title}
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-md bg-wind-ice text-wind-blue">
                        <Icon aria-hidden="true" className="h-6 w-6" />
                      </span>
                      <h2 className="mt-5 text-lg font-bold text-wind-navy">
                        {item.title}
                      </h2>
                      <p className="mt-3 text-sm leading-6 text-slate-600">
                        {item.text}
                      </p>
                    </article>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-wind-ice py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase text-wind-green">Founders</p>
            <h2 className="mt-3 text-3xl font-bold text-wind-navy sm:text-4xl">
              Built by operators focused on practical execution
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              WindCycle brings a project management mindset to an emerging
              infrastructure problem in the renewable energy industry.
            </p>
          </Reveal>

          <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2">
            {site.founders.map((founder, index) => (
              <Reveal delay={index * 0.06} key={founder}>
                <article className="rounded-lg border border-wind-line bg-white p-8 text-center shadow-soft">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-wind-navy text-2xl font-bold text-white">
                    {founder
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-wind-navy">
                    {founder}
                  </h3>
                  <p className="mt-2 font-semibold text-wind-green">Co-Founder</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
