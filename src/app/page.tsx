import { prisma } from "@/lib/db";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { HomeClient } from "./home-client";
import {
  SITE_NAME,
  DEFAULT_ACHIEVEMENTS,
} from "@/lib/constants";

export const revalidate = 3600;

export default async function Home() {
  // Fetch all home page data concurrently in a single parallel round-trip
  const [
    profile,
    projects,
    totalProjectsCount,
    skills,
    experiences,
    education,
  ] = await Promise.all([
    prisma.profile.findFirst().catch(() => null),
    prisma.project
      .findMany({
        where: { visible: true },
        orderBy: { sortOrder: "asc" },
        take: 3,
        select: {
          id: true,
          name: true,
          description: true,
          architecture: true,
          link: true,
          repoUrl: true,
          tags: true,
          imageUrl: true,
        },
      })
      .catch(() => []),
    prisma.project
      .count({
        where: { visible: true },
      })
      .catch(() => 0),
    prisma.skill
      .findMany({
        orderBy: { sortOrder: "asc" },
        select: { id: true, name: true },
      })
      .catch(() => []),
    prisma.experience
      .findMany({
        where: { visible: true },
        orderBy: { sortOrder: "asc" },
      })
      .catch(() => []),
    prisma.education
      .findMany({
        orderBy: { sortOrder: "asc" },
      })
      .catch(() => []),
  ]);

  const techStack = [
    "Python",
    "PyTorch",
    "FastAPI",
    "React",
    "LangGraph",
    "OpenCV",
    "Supabase",
  ];

  const hasExperience = experiences.length > 0 || education.length > 0;

  return (
    <main className="min-h-screen bg-background flex flex-col justify-between overflow-x-clip">
      <div>
        <Navbar name={profile?.name || SITE_NAME} hasExperience={hasExperience} />
        <HomeClient
          profile={profile}
          projects={projects}
          totalProjectsCount={Math.max(totalProjectsCount, projects.length)}
          skills={skills}
          techStack={techStack}
          experiences={experiences}
          education={education}
          achievements={DEFAULT_ACHIEVEMENTS}
        />
      </div>
      <Footer name={profile?.name || SITE_NAME} hasExperience={hasExperience} />
    </main>
  );
}