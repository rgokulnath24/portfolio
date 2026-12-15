"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";

import { navItems } from "@/src/data/navbarItems";

export function Navbar() {
  const [open, setOpen] = useState(false);

  // Close the mobile menu with Escape and lock page scroll while it is open
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div className="mx-auto max-w-5xl">
        <div className="flex h-16 items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--background)]/80 px-5 shadow-lg shadow-black/5 backdrop-blur-xl sm:px-6">
          <a
            href="#home"
            aria-label="Gokulnath R, home"
            className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--foreground)] transition-all duration-200 hover:-translate-y-0.5 hover:text-[var(--accent-light)]"
          >
            <Image
              src="/logo-nav-dark.png"
              alt=""
              width={400}
              height={199}
              priority
              className="h-7 w-auto"
            />
            <span className="hidden sm:inline">GOKULNATH</span>
          </a>

          {/* Desktop links */}
          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="group hidden items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--foreground)] transition-all hover:border-[var(--accent)]/40 hover:text-[var(--accent-light)] sm:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] md:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        {open && (
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className="mt-2 max-h-[calc(100svh-6rem)] overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--background)]/95 p-2 shadow-lg shadow-black/10 backdrop-blur-xl md:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-sm font-medium text-[var(--muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
              >
                {item.label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-1 flex items-center justify-between rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-medium text-white"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}