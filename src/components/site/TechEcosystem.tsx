import { Link } from "@tanstack/react-router";
import { LogoMark } from "./LogoMark";
import { Reveal } from "./Reveal";
import { featuredLogos, techGroups, TRADEMARK_NOTICE } from "@/data/technology";
import { logoMarks } from "@/data/logo-marks";

/** Display names for the strip — the mark's own title is used for the accessible label. */
const DISPLAY_NAME: Record<string, string> = {
  aws: "AWS",
  azure: "Microsoft Azure",
  "google-cloud": "Google Cloud",
  sap: "SAP",
  snowflake: "Snowflake",
  databricks: "Databricks",
  openai: "OpenAI",
  anthropic: "Anthropic",
};

/**
 * Homepage technology ecosystem section.
 *
 * One restrained hairline-bounded strip — deliberately not a vendor logo wall. Logos are
 * monochrome and sized consistently; hover lifts them to full white, which is the only
 * interaction.
 */
export function TechEcosystem() {
  return (
    <section className="relative border-t border-white/5 py-28 md:py-36">
      <div className="container-x">
        <Reveal>
          <div className="text-eyebrow">Technology ecosystems we work with</div>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="text-display mt-6 max-w-4xl text-4xl md:text-6xl">
            POWERING INNOVATION ACROSS THE
            <br />
            <span className="text-muted-foreground">ENTERPRISE TECHNOLOGY ECOSYSTEM.</span>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-8 max-w-2xl text-muted-foreground">
            From cloud infrastructure and enterprise data platforms to advanced AI models, we
            engineer across leading technology ecosystems — and select the one that fits your
            architecture, existing investments and deployment constraints.
          </p>
        </Reveal>

        <Reveal delay={220}>
          <ul className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.04] sm:grid-cols-4">
            {featuredLogos.map((key) => (
              <li
                key={key}
                className="surface-1 flex flex-col items-center justify-center gap-5 px-4 py-11"
              >
                <LogoMark
                  logo={key}
                  className="h-11 w-auto text-foreground/75 transition-colors duration-300 hover:text-foreground"
                  label={logoMarks[key]?.title}
                />
                <span className="text-center text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                  {DISPLAY_NAME[key]}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={280}>
          <div className="mt-10 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <p className="max-w-xl text-xs leading-relaxed text-muted-foreground/60">
              {TRADEMARK_NOTICE}
            </p>
            <Link to="/technology" className="btn-ghost shrink-0">
              Explore the technology ecosystem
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
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Grouped platform detail, used on /technology. */
export function TechGroups() {
  return (
    <div className="space-y-24">
      {techGroups.map((g) => (
        <section key={g.slug} id={g.slug} className="scroll-mt-24">
          <Reveal>
            <div className="grid gap-4 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-5">
                <h2 className="text-display text-3xl md:text-4xl">{g.name}</h2>
              </div>
              <p className="text-muted-foreground md:col-span-7">{g.lead}</p>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {g.platforms.map((p, i) => (
              <Reveal key={p.name} delay={i * 50}>
                <div className="card-dark h-full p-7">
                  <div className="flex items-center gap-4">
                    {p.logo ? (
                      <LogoMark logo={p.logo} className="h-9 w-auto shrink-0 text-foreground/80" />
                    ) : null}
                    <h3 className="text-lg font-medium tracking-tight">{p.name}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.blurb}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
