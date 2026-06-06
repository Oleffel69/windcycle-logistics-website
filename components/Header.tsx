"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ButtonLink } from "@/components/ButtonLink";
import { navItems } from "@/lib/navigation";

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-wind-line bg-white/94 shadow-line backdrop-blur">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Link
          className="focus-ring inline-flex items-center gap-3 rounded-md"
          href="/"
          onClick={() => setIsOpen(false)}
        >
          <Image
            alt="WindCycle Logistics"
            className="h-12 w-auto"
            height={256}
            priority
            src="/windcycle-wordmark.png"
            width={1011}
          />
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                aria-current={active ? "page" : undefined}
                className={`focus-ring rounded-md px-3 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-wind-ice text-wind-blue"
                    : "text-slate-700 hover:bg-wind-ice hover:text-wind-blue"
                }`}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden lg:block">
          <ButtonLink href="/contact" icon="calendar">
            Schedule a Consultation
          </ButtonLink>
        </div>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-md border border-wind-line text-wind-blue lg:hidden"
          onClick={() => setIsOpen((open) => !open)}
          type="button"
        >
          {isOpen ? (
            <X aria-hidden="true" className="h-6 w-6" />
          ) : (
            <Menu aria-hidden="true" className="h-6 w-6" />
          )}
        </button>
      </nav>

      {isOpen ? (
        <div
          className="border-t border-wind-line bg-white px-4 py-4 shadow-soft lg:hidden"
          id="mobile-navigation"
        >
          <div className="mx-auto grid max-w-7xl gap-2">
            {navItems.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  aria-current={active ? "page" : undefined}
                  className={`focus-ring rounded-md px-3 py-3 text-base font-semibold ${
                    active
                      ? "bg-wind-ice text-wind-blue"
                      : "text-slate-700 hover:bg-wind-ice hover:text-wind-blue"
                  }`}
                  href={item.href}
                  key={item.href}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
            <ButtonLink className="mt-2 w-full" href="/contact" icon="calendar">
              Schedule a Consultation
            </ButtonLink>
          </div>
        </div>
      ) : null}
    </header>
  );
}
