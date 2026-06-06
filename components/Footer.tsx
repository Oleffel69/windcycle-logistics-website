import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { navItems } from "@/lib/navigation";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-wind-line bg-wind-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr_0.9fr] lg:px-8">
        <div>
          <Image
            alt="WindCycle Logistics"
            className="h-16 w-auto rounded-sm bg-white px-2 py-1"
            height={256}
            src="/windcycle-wordmark.png"
            width={1011}
          />
          <p className="mt-5 max-w-md text-sm leading-6 text-slate-200">
            Project coordination for wind turbine blade decommissioning,
            transportation planning, onsite shredding coordination, recycling
            coordination, and landfill diversion planning.
          </p>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-300">
            WindCycle Logistics coordinates services through qualified partners
            and does not own trucking assets or recycling facilities.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Navigation</h2>
          <ul className="mt-4 grid gap-3 text-sm text-slate-200">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  className="focus-ring rounded-sm transition hover:text-white"
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Contact</h2>
          <ul className="mt-4 grid gap-3 text-sm text-slate-200">
            <li className="flex gap-3">
              <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 text-wind-green" />
              <span>Headquarters: {site.headquarters}</span>
            </li>
            <li className="flex gap-3">
              <Phone aria-hidden="true" className="mt-0.5 h-5 w-5 text-wind-green" />
              <a className="focus-ring rounded-sm hover:text-white" href="tel:3609751394">
                {site.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail aria-hidden="true" className="mt-0.5 h-5 w-5 text-wind-green" />
              <a
                className="focus-ring rounded-sm hover:text-white"
                href={`mailto:${site.email}`}
              >
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-slate-300 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>
            Copyright {new Date().getFullYear()} WindCycle Logistics. All rights
            reserved.
          </p>
          <p>Initial market focus: Wyoming. Future expansion: Western United States.</p>
        </div>
      </div>
    </footer>
  );
}
