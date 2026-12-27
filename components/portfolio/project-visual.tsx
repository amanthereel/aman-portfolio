import type { Project } from "@/lib/content"

// Decorative graphics, not real project data. Set `image` in lib/content.ts to use a screenshot.
export function ProjectVisual({ project }: { project: Project }) {
  if (project.image) {
    return <img src={project.image} alt={`Screenshot of ${project.title}`} className="h-full w-full object-cover" />
  }
  return (
    <svg viewBox="0 0 400 220" aria-hidden="true" className="visual h-full w-full text-primary" fill="none" stroke="currentColor" strokeWidth="1.5">
      {project.visual === "detect" && (
        <>
          {[30, 55, 80, 105].map((r) => (
            <ellipse key={r} cx="200" cy="110" rx={r * 1.6} ry={r * 0.8} opacity="0.2" />
          ))}
          <g className="lock" strokeWidth="3">
            <path d="M140 80V60h24M236 60h24v20M260 140v20h-24M164 160h-24v-20" />
          </g>
          <circle className="ping" cx="200" cy="110" r="7" fill="currentColor" />
        </>
      )}
      {project.visual === "pipeline" && (
        <>
          <path className="flow" d="M50 110H350" strokeDasharray="6 8" strokeWidth="2.5" />
          {[50, 150, 250, 350].map((x) => (
            <rect key={x} x={x - 22} y="88" width="44" height="44" rx="10" fill="var(--card)" />
          ))}
          <path d="M40 110h20M140 103h20M140 110h20M140 117h20M240 118l10-16 10 16M342 110l6 6 11-13" />
        </>
      )}
      {project.visual === "map" && (
        <>
          <path d="M0 60H400M0 130H400M0 185H400M70 0V220M170 0V220M300 0V220M0 220L260 0" opacity="0.25" />
          {[[170, 60, 26], [300, 130, 18], [95, 130, 12], [240, 185, 9]].map(([x, y, r]) => (
            <g key={x}>
              <circle cx={x} cy={y} r={r} fill="currentColor" opacity="0.2" stroke="none" />
              <circle className="ping" cx={x} cy={y} r="4" fill="currentColor" />
            </g>
          ))}
        </>
      )}
      {project.visual === "bars" && (
        <>
          <path d="M40 185H360" opacity="0.4" />
          {[50, 85, 65, 140, 160, 100, 55].map((h, i) => (
            <rect key={i} className="bar" x={60 + i * 42} y={185 - h} width="24" height={h} rx="4" fill="currentColor" opacity={0.3 + i * 0.08} stroke="none" />
          ))}
        </>
      )}
    </svg>
  )
}
