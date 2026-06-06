import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact WindCycle Logistics in Camas, Washington to discuss wind turbine blade disposal, recycling coordination, transportation planning, and landfill diversion.",
  alternates: {
    canonical: "/contact"
  }
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Schedule a wind blade disposal or recycling coordination consultation"
      >
        Share project location, blade volume, timing, stakeholder requirements,
        and diversion goals. WindCycle will review the coordination path and
        respond with next steps.
      </PageHeader>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <Reveal>
            <aside className="rounded-lg border border-wind-line bg-wind-ice p-6 shadow-soft">
              <h2 className="text-2xl font-bold text-wind-navy">WindCycle Logistics</h2>
              <p className="mt-3 leading-7 text-slate-600">
                Coordination support for wind farm owners, utilities,
                landfill operators, and decommissioning contractors.
              </p>

              <dl className="mt-8 grid gap-5">
                <div className="flex gap-4">
                  <dt>
                    <span className="flex h-11 w-11 items-center justify-center rounded-md bg-white text-wind-blue">
                      <MapPin aria-hidden="true" className="h-6 w-6" />
                    </span>
                    <span className="sr-only">Headquarters</span>
                  </dt>
                  <dd>
                    <p className="font-bold text-wind-navy">Headquarters</p>
                    <p className="mt-1 text-slate-600">{site.headquarters}</p>
                  </dd>
                </div>

                <div className="flex gap-4">
                  <dt>
                    <span className="flex h-11 w-11 items-center justify-center rounded-md bg-white text-wind-blue">
                      <Phone aria-hidden="true" className="h-6 w-6" />
                    </span>
                    <span className="sr-only">Phone</span>
                  </dt>
                  <dd>
                    <p className="font-bold text-wind-navy">Phone</p>
                    <a
                      className="focus-ring mt-1 inline-block rounded-sm text-slate-600 hover:text-wind-blue"
                      href="tel:3609751394"
                    >
                      {site.phone}
                    </a>
                  </dd>
                </div>

                <div className="flex gap-4">
                  <dt>
                    <span className="flex h-11 w-11 items-center justify-center rounded-md bg-white text-wind-blue">
                      <Mail aria-hidden="true" className="h-6 w-6" />
                    </span>
                    <span className="sr-only">Email</span>
                  </dt>
                  <dd>
                    <p className="font-bold text-wind-navy">Email</p>
                    <a
                      className="focus-ring mt-1 inline-block rounded-sm text-slate-600 hover:text-wind-blue"
                      href={`mailto:${site.email}`}
                    >
                      {site.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </Reveal>

          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
