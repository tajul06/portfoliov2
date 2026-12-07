import Link from "next/link";
import { ArrowLeft, Mail, Github, Linkedin, MapPin, ExternalLink } from "lucide-react";
import { prisma } from "@/lib/db";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import {
  SITE_NAME,
  SITE_EMAIL,
  SITE_GITHUB,
  SITE_LINKEDIN,
  SITE_LOCATION,
  formatYearOnly,
  formatYearRange,
  stripMarkdown,
} from "@/lib/constants";
import { PrintResumeButton } from "./print-button";

export const revalidate = 3600;

export default async function ResumePage() {
  const [profile, projects, skills, experiences, education] = await Promise.all([
    prisma.profile.findFirst().catch(() => null),
    prisma.project
      .findMany({
        where: { visible: true },
        orderBy: { sortOrder: "asc" },
      })
      .catch(() => []),
    prisma.skill.findMany({ orderBy: { sortOrder: "asc" } }).catch(() => []),
    prisma.experience
      .findMany({
        where: { visible: true },
        orderBy: { sortOrder: "asc" },
      })
      .catch(() => []),
    prisma.education.findMany({ orderBy: { sortOrder: "asc" } }).catch(() => []),
  ]);

  const name = profile?.name || SITE_NAME;
  const email = profile?.email || SITE_EMAIL;
  const github = profile?.githubUrl || SITE_GITHUB;
  const linkedin = profile?.linkedinUrl || SITE_LINKEDIN;
  const location = profile?.location || SITE_LOCATION;

  const groupedSkills = skills.reduce<Record<string, string[]>>((acc, skill) => {
    const group = skill.group || "Core";
    if (!acc[group]) acc[group] = [];
    acc[group].push(skill.name);
    return acc;
  }, {});

  return (
    <main className="min-h-screen bg-background flex flex-col justify-between">
      <div>
        <div className="print:hidden">
          <Navbar name={name} />
        </div>

        {/* Top Action Bar */}
        <div className="container mx-auto px-6 py-6 max-w-4xl flex items-center justify-between gap-4 print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <PrintResumeButton />
        </div>

        {/* Printable CV Sheet */}
        <article className="container mx-auto px-6 pb-16 max-w-4xl print:px-0 print:pb-0">
          <div className="rounded-3xl border border-border bg-card p-8 md:p-12 shadow-xl space-y-8 print:border-none print:shadow-none print:p-0 print:bg-white print:text-black">
            {/* Header */}
            <header className="border-b border-border/70 pb-6 print:border-neutral-300">
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground print:text-black">
                {name}
              </h1>
              <p className="text-base md:text-lg text-accent font-medium mt-1 print:text-neutral-700">
                Software &amp; AI Developer — RAG Pipelines, FastAPI/React, Local Voice &amp; Vision
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4 text-xs sm:text-sm text-muted-foreground print:text-neutral-700">
                {location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {location}
                  </span>
                )}
                {email && (
                  <a href={`mailto:${email}`} className="inline-flex items-center gap-1.5 hover:text-foreground">
                    <Mail className="w-3.5 h-3.5" />
                    {email}
                  </a>
                )}
                {github && (
                  <a href={github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground">
                    <Github className="w-3.5 h-3.5" />
                    {github.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                  </a>
                )}
                {linkedin && (
                  <a href={linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground">
                    <Linkedin className="w-3.5 h-3.5" />
                    {linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                  </a>
                )}
              </div>
            </header>

            {/* Summary */}
            {profile?.bio && (
              <section className="space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-accent print:text-black">
                  Summary
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line print:text-neutral-800">
                  {profile.bio}
                </p>
              </section>
            )}

            {/* Experience */}
            {experiences.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-accent print:text-black">
                  Experience
                </h2>
                <div className="space-y-4">
                  {experiences.map((exp) => (
                    <div key={exp.id} className="space-y-1">
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                        <h3 className="text-base font-bold text-foreground print:text-black">
                          {exp.role} <span className="font-normal text-muted-foreground">— {exp.company}</span>
                        </h3>
                        <span className="text-xs font-mono text-muted-foreground print:text-neutral-600">
                          {formatYearRange(exp.startDate, exp.endDate)}
                        </span>
                      </div>
                      {exp.bullets.length > 0 && (
                        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 print:text-neutral-800">
                          {exp.bullets.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Projects */}
            {projects.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-accent print:text-black">
                  Selected Projects
                </h2>
                <div className="space-y-4">
                  {projects.map((project) => (
                    <div key={project.id} className="space-y-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-base font-bold text-foreground print:text-black">
                          {project.name}
                        </h3>
                        <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground print:text-neutral-600">
                          {project.link && (
                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-accent">
                              <span>Live</span>
                              <ExternalLink className="w-3 h-3 print:hidden" />
                            </a>
                          )}
                          {project.repoUrl && (
                            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                              GitHub
                            </a>
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed print:text-neutral-800">
                        {stripMarkdown(project.description)}
                      </p>
                      {project.tags.length > 0 && (
                        <p className="text-xs font-mono text-muted-foreground/80 print:text-neutral-600">
                          Stack: {project.tags.slice(0, 4).join(" · ")}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Skills */}
            {Object.keys(groupedSkills).length > 0 && (
              <section className="space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-accent print:text-black">
                  Technical Skills
                </h2>
                <div className="grid sm:grid-cols-2 gap-2.5 text-sm">
                  {Object.entries(groupedSkills).map(([group, items]) => (
                    <div key={group} className="text-muted-foreground print:text-neutral-800">
                      <span className="font-semibold text-foreground print:text-black">{group}: </span>
                      {items.join(", ")}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Education */}
            {education.length > 0 && (
              <section className="space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-accent print:text-black">
                  Education
                </h2>
                <div className="space-y-3">
                  {education.map((edu) => (
                    <div key={edu.id} className="space-y-0.5">
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                        <h3 className="text-base font-bold text-foreground print:text-black">
                          {edu.degree}
                        </h3>
                        <span className="text-xs font-mono text-muted-foreground print:text-neutral-600">
                          {formatYearOnly(edu.endDate, "Present")}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground print:text-neutral-700">{edu.institution}</p>
                      {edu.details && (
                        <p className="text-xs text-muted-foreground/90 print:text-neutral-600">{edu.details}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </article>
      </div>

      <div className="print:hidden">
        <Footer name={name} />
      </div>
    </main>
  );
}
