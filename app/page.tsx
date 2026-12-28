import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react"
import { Nav } from "@/components/portfolio/nav"
import { Greeting } from "@/components/portfolio/greeting"
import { Reveal } from "@/components/portfolio/reveal"
import { ToolsMarquee } from "@/components/portfolio/tools-marquee"
import { ProjectVisual } from "@/components/portfolio/project-visual"
import { MusicPlayer } from "@/components/portfolio/music-player"
import { certification, education, experience, languages, profile, projects, skillGroups } from "@/lib/content"

function Socials() {
  return (
    <>
      <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="icon-btn">
        <Github size={20} />
      </a>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="icon-btn">
        <Linkedin size={20} />
      </a>
    </>
  )
}

export default function Portfolio() {
  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <MusicPlayer />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-[60] focus:bg-card focus:p-3">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <section id="home" className="relative overflow-hidden">
          <svg aria-hidden="true" className="contours" viewBox="0 0 800 800" fill="none" stroke="currentColor">
            {Array.from({ length: 9 }, (_, i) => (
              <path
                key={i}
                transform={`translate(400 400) rotate(${i * 7}) scale(${0.3 + i * 0.14})`}
                d="M0-260C150-270 290-140 260 20S130 290-40 260-290 120-260-60-150-250 0-260Z"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          <div className="wrap relative flex min-h-[calc(100svh-4rem)] flex-col-reverse items-center justify-center gap-10 py-14 md:flex-row md:justify-between">
            <div className="intro flex max-w-2xl flex-col items-start gap-5">
              <div className="flex items-center gap-3 text-lg font-semibold text-primary">
                <img
                  src={profile.photo}
                  alt={profile.name}
                  width={62}
                  height={62}
                  className="size-[62px] rounded-full object-cover object-[50%_20%] md:hidden"
                />
                <p>
                  <Greeting />, welcome. I&apos;m
                </p>
              </div>
              <h1 className="font-display text-[clamp(2.5rem,7vw,4.25rem)] font-bold leading-[1.05] tracking-tight">{profile.name}</h1>
              <p className="font-display text-[clamp(1.35rem,3vw,1.875rem)] font-medium leading-snug text-primary">{profile.headline}</p>
              <p className="max-w-xl leading-relaxed text-muted-foreground">{profile.intro}</p>
              <div className="flex flex-wrap items-center gap-3">
                <a href={profile.cv} target="_blank" rel="noopener" className="btn btn-solid">
                  View CV
                </a>
                <a href="#contact" className="btn">
                  Let&apos;s Talk
                </a>
                <div className="flex gap-3">
                  <Socials />
                </div>
              </div>
              <a href={profile.cv} download className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary">
                <Download size={16} /> Download CV
              </a>
            </div>
            <div className="portrait hidden shrink-0 md:block">
              <img src={profile.photo} alt={profile.name} width={340} height={340} fetchPriority="high" />
            </div>
          </div>
        </section>

        <ToolsMarquee />

        <section id="skills" className="section wrap">
          <Reveal>
            <h2 className="title">Technology Skills</h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group, i) => (
              <Reveal key={group.title} delay={i * 80}>
                <div className="card h-full p-6">
                  <h3 className="mb-4 font-display text-lg font-bold">{group.title}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="chip">{item}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="projects" className="section wrap">
          <Reveal>
            <h2 className="title">Projects</h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project, i) => (
              <Reveal key={project.title} delay={(i % 2) * 100} className={i === 0 ? "md:col-span-2" : i === 3 ? "md:col-span-2" : ""}>
                <article className={`card flex h-full flex-col overflow-hidden ${i === 0 || i === 3 ? "md:flex-row" : ""}`}>
                  <div className={`h-52 shrink-0 bg-primary/5 ${i === 0 || i === 3 ? "md:h-auto md:min-h-72 md:w-1/2" : ""}`}>
                    <ProjectVisual project={project} />
                  </div>
                  <div className="flex flex-1 flex-col items-start gap-3 p-6 md:p-8">
                    <p className="text-sm font-semibold text-primary">{project.tag}</p>
                    <h3 className="font-display text-2xl font-bold leading-tight">{project.title}</h3>
                    <p className="leading-relaxed text-muted-foreground">{project.summary}</p>
                    <ul className="flex flex-wrap gap-2">
                      {project.stack.map((s) => (
                        <li key={s} className="chip">{s}</li>
                      ))}
                    </ul>
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-11 items-center gap-1 font-semibold text-primary">
                        {project.linkLabel} <ArrowUpRight size={18} />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="experience" className="section wrap">
          <Reveal>
            <h2 className="title">Experience &amp; Education</h2>
          </Reveal>
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="card mb-6 p-6 md:p-8">
                <p className="text-sm font-semibold text-primary">{experience.period}</p>
                <h3 className="mt-2 font-display text-xl font-bold">{experience.role}</h3>
                <p className="text-muted-foreground">{experience.place}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
                  {experience.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
              <div className="card p-6 md:p-8">
                <p className="text-sm font-semibold text-primary">Certification · {certification.date}</p>
                <h3 className="mt-2 font-display text-xl font-bold">{certification.title}</h3>
                <p className="text-muted-foreground">{certification.issuer}</p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <ol className="ml-2 border-l-2 border-border">
                {education.map((e) => (
                  <li key={e.title} className="relative pb-8 pl-6">
                    <span className="absolute -left-[7px] top-1.5 size-3 rounded-full bg-primary" />
                    <p className="text-sm font-semibold text-primary">{e.period}</p>
                    <h3 className="font-display text-lg font-bold">{e.title}</h3>
                    <p className="text-muted-foreground">{e.place}</p>
                  </li>
                ))}
              </ol>
              <p className="ml-2 text-muted-foreground">
                <strong className="text-foreground">Languages:</strong> {languages.join(", ")}
              </p>
            </Reveal>
          </div>
        </section>

        <section id="contact" className="section wrap">
          <Reveal>
            <div className="rounded-3xl bg-[#1f5c43] p-8 text-white md:p-14">
              <h2 className="max-w-2xl font-display text-3xl font-bold leading-tight md:text-5xl">Hiring interns or junior developers? Let&apos;s talk.</h2>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href={`mailto:${profile.email}`} className="btn max-w-full border-white bg-white px-4 text-sm text-[#17201b] sm:px-6 sm:text-base">
                  <Mail size={18} className="shrink-0 max-[400px]:hidden" /> <span className="break-all">{profile.email}</span>
                </a>
                <Socials />
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <footer className="wrap border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </div>
  )
}
