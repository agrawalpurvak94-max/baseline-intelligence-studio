import { logoMarks } from "@/data/logo-marks";

/**
 * Renders a vendor mark monochrome via currentColor.
 *
 * Proportions are never altered: the source viewBox is preserved, height is locked by the
 * caller and width is derived by the browser. Do not add width/height overrides that break
 * the aspect ratio, and do not apply a colour other than currentColor.
 */
export function LogoMark({
  logo,
  className = "h-7 w-auto",
  label,
}: {
  logo: string;
  className?: string;
  label?: string;
}) {
  const mark = logoMarks[logo];
  if (!mark) return null;
  const title = label ?? mark.title;
  return (
    <svg
      viewBox={mark.viewBox}
      role="img"
      aria-label={`${title} logo`}
      className={className}
      fill="currentColor"
      preserveAspectRatio="xMidYMid meet"
    >
      <title>{title}</title>
      {mark.paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
