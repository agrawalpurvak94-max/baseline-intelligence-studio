import { Link } from "@tanstack/react-router";
import { useEffect, useId, useRef, useState } from "react";
import { ServiceIcon } from "./ServiceIcon";
import { SERVICE_COLUMNS, servicesInColumn } from "@/data/services";

const links = [
  { to: "/solutions", label: "Solutions" },
  { to: "/industries", label: "Industries" },
  { to: "/work", label: "Work" },
  { to: "/technology", label: "Technology" },
  { to: "/about", label: "About" },
] as const;

/** Secondary destinations, surfaced in the mega menu footer and the mobile drawer. */
const secondaryLinks = [
  { to: "/capabilities", label: "Capabilities" },
  { to: "/insights", label: "Insights" },
] as const;

export const CALENDLY_URL = "https://calendly.com/purvak/businessconsultation";
export const LINKEDIN_URL = "https://www.linkedin.com/in/purvakagrawal/";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const menuId = useId();
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Hover opens the panel, so a pointer user's click arrives *after* mouseenter has
  // already opened it. Both flags are refs, read synchronously: a click handler created
  // in the previous render would otherwise see a stale `servicesOpen` and toggle shut.
  const openedByHover = useRef(false);
  const openRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the mega menu and returns focus to the trigger.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setServices(false);
      setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Clicking or tabbing outside the header closes the mega menu.
  useEffect(() => {
    if (!servicesOpen) return;
    const onOutside = (e: Event) => {
      if (!headerRef.current?.contains(e.target as Node)) setServices(false);
    };
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  }, [servicesOpen]);

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    },
    [],
  );

  const setServices = (next: boolean) => {
    openRef.current = next;
    if (!next) openedByHover.current = false;
    setServicesOpen(next);
  };

  const openServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (!openRef.current) openedByHover.current = true;
    setServices(true);
  };

  // Click is authoritative: it opens when closed, and closes when the user had already
  // opened it deliberately. A click that merely follows a hover-open keeps the panel open.
  const toggleServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (openRef.current && openedByHover.current) {
      openedByHover.current = false;
      return;
    }
    setServices(!openRef.current);
  };
  // Small grace period so the pointer can cross the gap to the panel.
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setServices(false), 120);
  };

  return (
    <header
      ref={headerRef}
      className={[
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || servicesOpen
          ? "backdrop-blur-xl bg-background/60 border-b border-white/5"
          : "bg-transparent",
      ].join(" ")}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <Link to="/" className="group flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-md">
            <span className="absolute inset-0 rounded-md bg-gradient-to-br from-purple-soft to-purple-deep opacity-90" />
            <span className="absolute inset-[2px] rounded-[5px] bg-background" />
            <span className="relative text-[11px] font-semibold tracking-tight text-foreground">
              B
            </span>
          </span>
          <span className="text-sm font-medium tracking-tight">
            Baseline<span className="text-muted-foreground"> AI</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 text-[13px] md:flex" aria-label="Primary">
          <div onMouseEnter={openServices} onMouseLeave={scheduleClose} className="relative">
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls={menuId}
              onClick={toggleServices}
              className={[
                "inline-flex items-center gap-1.5 rounded-full px-3 py-2 transition-colors",
                servicesOpen ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              Services
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
                className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </div>

          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onMouseEnter={scheduleClose}
              className="rounded-full px-3 py-2 text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-primary text-[13px]"
          >
            Book a Strategy Call
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>

        <button
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {/* ── Desktop mega menu ───────────────────────────────────────────── */}
      {servicesOpen && (
        <div
          id={menuId}
          onMouseEnter={openServices}
          onMouseLeave={scheduleClose}
          className="hidden border-t border-white/5 bg-background/95 backdrop-blur-xl md:block"
        >
          <div className="container-x py-10">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              {(["a", "b"] as const).map((col) => (
                <div
                  key={col}
                  className={col === "b" ? "lg:border-l lg:border-white/5 lg:pl-16" : ""}
                >
                  <div className="flex items-baseline justify-between border-b border-white/5 pb-4">
                    <h2 className="text-eyebrow">{SERVICE_COLUMNS[col].name}</h2>
                  </div>
                  <ul className="mt-5 grid gap-1">
                    {servicesInColumn(col).map((s) => (
                      <li key={s.slug}>
                        <Link
                          to="/services/$slug"
                          params={{ slug: s.slug }}
                          onClick={() => setServices(false)}
                          className="group flex items-start gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-white/[0.04]"
                        >
                          <ServiceIcon
                            d={s.icon}
                            className="mt-0.5 h-[18px] w-[18px] shrink-0 text-purple-soft/80 transition-colors group-hover:text-purple-soft"
                          />
                          <span>
                            <span className="block text-[13.5px] font-medium text-foreground">
                              {s.name}
                            </span>
                            <span className="mt-1 block text-[12.5px] leading-relaxed text-muted-foreground">
                              {s.menuBlurb}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-6 text-[13px]">
              <div className="flex flex-wrap items-center gap-5">
                <Link
                  to="/services"
                  onClick={() => setServices(false)}
                  className="text-purple-soft transition-colors hover:text-white"
                >
                  All services →
                </Link>
                {secondaryLinks.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setServices(false)}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
              <p className="text-xs text-muted-foreground/70">
                Cloud agnostic. AI native. Enterprise ready.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── Mobile drawer ───────────────────────────────────────────────── */}
      {open && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/5 bg-background/95 backdrop-blur-xl md:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            <button
              type="button"
              onClick={() => setMobileServicesOpen((v) => !v)}
              aria-expanded={mobileServicesOpen}
              className="flex items-center justify-between py-2 text-[15px] text-foreground"
            >
              Services
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
                className={`transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {mobileServicesOpen && (
              <div className="mb-2 border-l border-white/10 pl-4">
                {(["a", "b"] as const).map((col) => (
                  <div key={col} className="py-2">
                    <div className="text-eyebrow">{SERVICE_COLUMNS[col].name}</div>
                    <ul className="mt-2 grid gap-0.5">
                      {servicesInColumn(col).map((s) => (
                        <li key={s.slug}>
                          <Link
                            to="/services/$slug"
                            params={{ slug: s.slug }}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-3 py-2 text-[14px] text-muted-foreground"
                          >
                            <ServiceIcon
                              d={s.icon}
                              className="h-4 w-4 shrink-0 text-purple-soft/80"
                            />
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <Link
                  to="/services"
                  onClick={() => setOpen(false)}
                  className="block py-2 text-[14px] text-purple-soft"
                >
                  All services →
                </Link>
              </div>
            )}

            {[...links, ...secondaryLinks].map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-2 text-[15px] text-muted-foreground"
                activeProps={{ className: "text-foreground" }}
              >
                {l.label}
              </Link>
            ))}

            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-3 justify-center"
            >
              Book a Strategy Call
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
