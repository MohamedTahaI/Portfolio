import Backdrop from "@/components/Backdrop";
import HeroPhoto from "@/components/HeroPhoto";
import Icon from "@/components/Icon";
import Motion from "@/components/Motion";
import Tilt from "@/components/Tilt";
import { about, education, experience, internships, profile, projects, skills } from "@/lib/data";

const nav = ["About", "Skills", "Experience", "Projects", "Contact"];
const socials = [
  { label: "GitHub", href: profile.github, icon: "github", handle: "MohamedTahaI" },
  { label: "LinkedIn", href: profile.linkedin, icon: "linkedin", handle: "Mohamed Taha" },
  { label: "Facebook", href: profile.facebook, icon: "facebook", handle: "mohamed.taha.240807" },
] as const;
const contacts = [
  { label: "Email", href: `mailto:${profile.email}`, icon: "mail", handle: profile.email },
  ...socials,
] as const;
const external = { target: "_blank", rel: "noopener noreferrer" };

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="wrap scroll-mt-24 py-8 sm:scroll-mt-16 sm:py-14">
      <h2 className="reveal mb-6 border-t border-line pt-6 text-[1.7rem] leading-tight font-bold tracking-tight sm:mb-9 sm:pt-8 sm:text-4xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function Home() {
  // projects with a picture come first, so they share the top row
  const sorted = [...projects].sort((a, b) => Number(!!b.image) - Number(!!a.image));

  return (
    <>
      <Backdrop />
      <Motion />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-3">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-ink/95">
        <nav className="wrap flex flex-wrap items-center justify-between gap-x-4 py-3" aria-label="Main">
          <a href="#main" className="font-display text-lg font-bold">
            {profile.name}
          </a>
          <ul className="order-last flex w-full justify-between pt-2 text-sm text-muted sm:order-none sm:w-auto sm:gap-7 sm:pt-0">
            {nav.map((item) => (
              <li key={item}>
                <a className="hover:text-accent" href={`#${item.toLowerCase()}`}>{item}</a>
              </li>
            ))}
          </ul>
          <a href={profile.cv} download className="btn btn-ghost !py-1.5 text-sm">Download CV</a>
        </nav>
      </header>

      <main id="main">
        <section className="wrap grid items-center gap-4 pt-8 pb-4 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-2 lg:gap-8 lg:py-8">
          <div>
            <p className="enter text-sm text-muted">{profile.location}</p>
            <h1 className="enter enter-1 mt-2 text-[2.6rem] leading-[1.05] font-bold tracking-tight sm:text-7xl">
              {profile.name}
              <span className="mt-3 block text-lg leading-snug font-medium text-accent sm:text-[1.7rem]">{profile.headline}</span>
            </h1>
            <p className="enter enter-2 mt-4 max-w-xl text-base text-muted sm:mt-6 sm:text-lg">{profile.summary}</p>
            <div className="enter enter-3 mt-6 flex flex-wrap gap-3 sm:mt-8">
              <a href="#projects" className="btn btn-primary">View My Work</a>
              <a href="#contact" className="btn btn-ghost">Get In Touch</a>
            </div>
            <ul className="enter enter-4 mt-6 flex gap-5 text-muted">
              {socials.map((s) => (
                <li key={s.label}>
                  <a className="block py-1 hover:text-accent" href={s.href} aria-label={s.label} {...external}>
                    <Icon name={s.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <HeroPhoto name={profile.fullName} />
        </section>

        <Section id="about" title="About">
          <div className="grid items-start gap-7 lg:grid-cols-2 lg:gap-14">
            <div className="reveal space-y-4 text-base text-muted sm:text-lg">
              {about.map((p) => <p key={p}>{p}</p>)}
            </div>
            <dl className="reveal divide-y divide-line border-y border-line">
              {education.map((item) => (
                <div key={item.label} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-4">
                  <dt className="text-sm text-muted">{item.label}</dt>
                  <dd>
                    <span className="block font-semibold">{item.title}</span>
                    <span className="block text-sm text-muted">{item.text}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group) => (
              <li key={group.title} className="reveal">
                <div className="card tilt h-full">
                  <h3 className="mb-4 border-b border-line pb-3 font-semibold">{group.title}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => <li key={item} className="tag">{item}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="space-y-4 border-l border-line pl-5 sm:pl-6">
            {experience.map((job) => (
              <li key={job.company} className="reveal relative">
                <span className="absolute top-7 -left-[1.5rem] size-2 rounded-full bg-accent sm:-left-[1.75rem]" />
                <article className="card tilt">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="text-lg font-semibold">
                      {job.role} <span className="font-medium text-accent">at {job.company}</span>
                    </h3>
                    <p className="text-sm text-muted">{job.period}</p>
                  </div>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-muted marker:text-line">
                    {job.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
          <h3 className="reveal mt-10 mb-5 text-2xl font-bold">Internships</h3>
          <ul className="grid gap-4 md:grid-cols-3">
            {internships.map((item) => (
              <li key={`${item.company} ${item.track}`} className="reveal">
                <article className="card tilt h-full">
                  <p className="text-sm text-muted">{item.date}</p>
                  <h4 className="mt-2 text-lg font-semibold">{item.track}</h4>
                  <p className="text-sm text-accent">{item.company}</p>
                  <p className="mt-2 text-sm text-muted">{item.text}</p>
                </article>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="projects" title="Projects">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sorted.map((project) => (
              <li key={project.title} className="reveal">
                <article className="card tilt flex h-full flex-col">
                  {project.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={project.image} alt={project.photo ?? `${project.title} preview`} title={project.credit} width={960} height={582} loading="lazy" decoding="async" className={project.photo ? "thumb thumb-photo" : "thumb"} />
                  )}
                  <ProjectText project={project} />
                </article>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" title="Contact">
          <div className="reveal card grid grid-cols-1 gap-6 *:min-w-0 sm:!p-9 lg:grid-cols-2 lg:gap-12">
            <div>
              <h3 className="text-2xl leading-snug font-semibold text-balance sm:text-3xl">Email is the fastest way to reach me.</h3>
              <p className="mt-3 max-w-md text-muted">You can also find me on GitHub, LinkedIn and Facebook.</p>
              <a href={`mailto:${profile.email}`} className="btn btn-primary mt-6">Send An Email</a>
            </div>
            <ul className="divide-y divide-line border-y border-line">
              {contacts.map((s) => (
                <li key={s.label}>
                  <a className="group flex items-center gap-4 py-3.5" href={s.href} {...(s.icon === "mail" ? {} : external)}>
                    <Icon name={s.icon} className="size-5 shrink-0 text-muted group-hover:text-accent" />
                    <span className="flex min-w-0 flex-col sm:flex-row sm:items-baseline sm:gap-4">
                      <span className="w-20 shrink-0 font-semibold">{s.label}</span>
                      <span className="text-sm break-all text-muted group-hover:text-accent">{s.handle}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      </main>

      <footer className="mt-6 border-t border-line px-5 py-6 text-center text-sm text-muted">
        <p>© {new Date().getFullYear()} {profile.fullName} · {profile.location}</p>
      </footer>
      <Tilt />
    </>
  );
}

function ProjectText({ project }: { project: (typeof projects)[number] }) {
  return (
    <div className="relative flex grow flex-col">
      <p className="text-sm text-muted">{project.tag}</p>
      <h3 className="mt-1 text-xl font-semibold">{project.title}</h3>
      <p className="mt-2 mb-4 text-muted">{project.text}</p>
      <ul className="flex flex-wrap gap-2">
        {project.stack.map((item) => <li key={item} className="tag">{item}</li>)}
      </ul>
      {project.links.length > 0 && (
        <p className="mt-auto flex flex-wrap gap-5 pt-4 text-sm font-semibold">
          {project.links.map((link) => (
            <a key={link.href} className="link" href={link.href} {...external} aria-label={`${link.label}: ${project.title}`}>
              {link.label}
            </a>
          ))}
        </p>
      )}
    </div>
  );
}
