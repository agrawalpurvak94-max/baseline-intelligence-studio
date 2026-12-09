import { Link } from "@tanstack/react-router";
import { LINKEDIN_URL } from "./Nav";
import { TRADEMARK_NOTICE } from "@/data/technology";

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/5">
      <div className="container-x grid gap-12 py-16 md:grid-cols-5">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-md">
              <span className="absolute inset-0 rounded-md bg-gradient-to-br from-purple-soft to-purple-deep opacity-90" />
              <span className="absolute inset-[2px] rounded-[5px] bg-background" />
              <span className="relative text-[11px] font-semibold">B</span>
            </span>
            <span className="text-sm font-medium">Baseline AI</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Enterprise AI &amp; Engineering. We design, build and deploy intelligent business
            systems across Data, AI, Cloud and Software.
          </p>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-purple-soft/80">
            Cloud agnostic · AI native · Enterprise ready
          </p>
          <p className="mt-4 text-xs text-muted-foreground/60">A Leadryze company.</p>
        </div>

        <div>
          <div className="text-eyebrow mb-4">Services</div>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/services" className="text-muted-foreground hover:text-foreground">
                All services
              </Link>
            </li>
            <li>
              <Link
                to="/services/$slug"
                params={{ slug: "cloud-consulting-architecture" }}
                className="text-muted-foreground hover:text-foreground"
              >
                Cloud & Architecture
              </Link>
            </li>
            <li>
              <Link
                to="/services/$slug"
                params={{ slug: "enterprise-data-engineering-analytics" }}
                className="text-muted-foreground hover:text-foreground"
              >
                Data Engineering
              </Link>
            </li>
            <li>
              <Link
                to="/services/$slug"
                params={{ slug: "enterprise-ai-agentic-ai" }}
                className="text-muted-foreground hover:text-foreground"
              >
                Enterprise & Agentic AI
              </Link>
            </li>
            <li>
              <Link
                to="/services/$slug"
                params={{ slug: "computer-vision-industrial-ai" }}
                className="text-muted-foreground hover:text-foreground"
              >
                Vision & Industrial AI
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <div className="text-eyebrow mb-4">Navigate</div>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/solutions" className="text-muted-foreground hover:text-foreground">
                Solutions
              </Link>
            </li>
            <li>
              <Link to="/industries" className="text-muted-foreground hover:text-foreground">
                Industries
              </Link>
            </li>
            <li>
              <Link to="/work" className="text-muted-foreground hover:text-foreground">
                Work
              </Link>
            </li>
            <li>
              <Link to="/technology" className="text-muted-foreground hover:text-foreground">
                Technology
              </Link>
            </li>
            <li>
              <Link to="/capabilities" className="text-muted-foreground hover:text-foreground">
                Capabilities
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-muted-foreground hover:text-foreground">
                About
              </Link>
            </li>
            <li>
              <Link to="/insights" className="text-muted-foreground hover:text-foreground">
                Insights
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <div className="text-eyebrow mb-4">Elsewhere</div>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                className="text-muted-foreground hover:text-foreground"
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <Link to="/contact" className="text-muted-foreground hover:text-foreground">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x flex flex-col gap-6 pb-6 md:flex-row md:items-end md:justify-between">
        <p className="text-display max-w-2xl text-2xl text-foreground/80 md:text-4xl">
          From complexity to intelligence.
        </p>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Baseline AI. All rights reserved.
        </p>
      </div>

      <div className="container-x border-t border-white/5 py-6">
        <p className="max-w-4xl text-[11px] leading-relaxed text-muted-foreground/50">
          {TRADEMARK_NOTICE}
        </p>
      </div>
    </footer>
  );
}
