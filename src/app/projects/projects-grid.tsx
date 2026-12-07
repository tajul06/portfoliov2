"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";
import { slugify, stripMarkdown } from "@/lib/constants";
import { FlagshipAiSenseiCard } from "@/components/flagship-ai-sensei-card";

interface Project {
  id: string;
  name: string;
  description: string;
  tags: string[];
  repoUrl: string | null;
  link: string | null;
  imageUrl: string | null;
  architecture?: string | null;
}

interface ProjectsGridProps {
  projects: Project[];
}

const FILTER_TABS = ["All", "RAG & LLMs", "Computer Vision", "Voice AI"] as const;
type FilterTab = (typeof FILTER_TABS)[number];

function matchesFilter(project: Project, tab: FilterTab): boolean {
  if (tab === "All") return true;
  const haystack = `${project.name} ${project.tags.join(" ")} ${project.description}`.toLowerCase();
  if (tab === "RAG & LLMs") {
    return /\b(rag|langchain|langgraph|llm|llama|faiss|pinecone|gemini|nlp|vector)\b/.test(haystack);
  }
  if (tab === "Computer Vision") {
    return /\b(computer vision|yolo|patchcore|clip|few-shot|object detection|visdrone|defect)\b/.test(haystack);
  }
  if (tab === "Voice AI") {
    return /\b(voice ai|whisper|tts|kokoro|speech|voice agent)\b/.test(haystack);
  }
  return true;
}

export function ProjectsGrid({ projects }: ProjectsGridProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>("All");

  if (projects.length === 0) {
    return (
      <div className="text-center py-20 rounded-3xl border border-border bg-card">
        <p className="text-muted-foreground text-lg">No projects added yet.</p>
      </div>
    );
  }

  const featuredIndex = projects.findIndex((p) =>
    p.name.toLowerCase().includes("ai sensei")
  );
  const orderedProjects =
    featuredIndex > 0
      ? [
          projects[featuredIndex],
          ...projects.slice(0, featuredIndex),
          ...projects.slice(featuredIndex + 1),
        ]
      : projects;

  const filteredProjects = orderedProjects.filter((p) => matchesFilter(p, activeTab));

  return (
    <div className="space-y-8">
      {/* Lightweight Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects by domain">
        {FILTER_TABS.map((tab) => {
          const count = orderedProjects.filter((p) => matchesFilter(p, tab)).length;
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab)}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                isActive
                  ? "bg-accent text-accent-foreground shadow-sm"
                  : "bg-card border border-border/80 text-muted-foreground hover:text-foreground hover:border-accent/40"
              }`}
            >
              <span>{tab}</span>
              <span
                className={`text-[10px] font-mono ${
                  isActive ? "text-accent-foreground/85" : "text-muted-foreground/70"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="text-center py-16 rounded-3xl border border-border bg-card">
          <p className="text-muted-foreground text-sm">No projects match this filter yet.</p>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2">
          {filteredProjects.map((project, index) => {
        if (project.name.toLowerCase().includes("ai sensei")) {
          return (
            <motion.div
              key={project.id}
              className="md:col-span-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0,
                ease: [0.25, 0.46, 0.45, 0.94] as any,
              }}
            >
              <FlagshipAiSenseiCard project={project} />
            </motion.div>
          );
        }

        const projectSlug = slugify(project.name);
        const projectHref = `/projects/${projectSlug}`;
        const previewText = stripMarkdown(project.description);

        return (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
              ease: [0.25, 0.46, 0.45, 0.94] as any,
            }}
          >
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="group p-7 rounded-2xl border border-border/80 bg-card hover:border-accent/60 hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full"
            >
              <div>
                {project.imageUrl && (
                  <div className="mb-5 rounded-xl overflow-hidden aspect-video border border-border/50">
                    <img
                      src={project.imageUrl}
                      alt={project.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  </div>
                )}

                <div className="mb-2">
                  <Link
                    href={projectHref}
                    className="text-2xl font-bold text-foreground group-hover:text-accent transition-colors"
                  >
                    {project.name}
                  </Link>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed line-clamp-3 text-sm">
                  {previewText}
                </p>
              </div>

              <div>
                {/* Tech stack pills */}
                {project.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className="pill text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-4 pt-4 border-t border-border/60">
                  <Link
                    href={projectHref}
                    className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors inline-flex items-center gap-1"
                  >
                    <span>Read Overview</span>
                    <span>→</span>
                  </Link>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1.5"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Code</span>
                    </a>
                  )}

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-muted-foreground hover:text-accent transition-colors inline-flex items-center gap-1"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        );
      })}
        </div>
      )}
    </div>
  );
}
