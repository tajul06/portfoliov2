"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink, Github, Layers, Monitor, Cpu } from "lucide-react";
import { slugify, stripMarkdown } from "@/lib/constants";
import ChatPreview from "@/components/chat-preview";

interface ArchitectureStage {
  title: string;
  items: string[];
}

export interface FlagshipProject {
  id: string;
  name: string;
  description: string;
  tags: string[];
  repoUrl: string | null;
  link: string | null;
  imageUrl?: string | null;
  architecture?: string | null;
}

function parseArchitectureStages(architecture?: string | null): ArchitectureStage[] | null {
  if (!architecture) return null;
  try {
    const parsed = typeof architecture === "string" ? JSON.parse(architecture) : architecture;
    if (parsed && Array.isArray(parsed.stages) && parsed.stages.length > 0) {
      return parsed.stages as ArchitectureStage[];
    }
  } catch {
    return null;
  }
  return null;
}

const BENCHMARKS = [
  { value: "0.625", label: "Hit@5", sub: "+11.2% w/ Jina" },
  { value: "97.4%", label: "Faithfulness", sub: "n = 38 evals" },
  { value: "6.44s", label: "Avg Latency", sub: "+0.81s rerank" },
];

export function FlagshipAiSenseiCard({ project }: { project: FlagshipProject }) {
  const [activeTab, setActiveTab] = useState<"architecture" | "preview">("architecture");
  const projectHref = `/projects/${slugify(project.name)}`;
  const previewText = stripMarkdown(project.description).replace(/\bLangChain\b/g, "LangGraph");
  const normalizedTags = project.tags.map((tag) =>
    tag === "LangChain" ? "LangGraph" : tag
  );
  const stages = parseArchitectureStages(project.architecture);

  return (
    <div className="group min-w-0 p-5 sm:p-7 md:p-8 rounded-2xl border border-border/80 bg-card hover:border-accent/60 hover:shadow-xl transition-all duration-300">
      <div className="grid lg:grid-cols-12 gap-8 items-center min-w-0">
        {/* Left: Flagship Narrative, Benchmarks, Tags & Links */}
        <div className="lg:col-span-6 flex flex-col justify-between h-full min-w-0">
          <div>
            <div className="mb-3">
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-secondary border border-border/70 text-muted-foreground">
                Hosted on Vercel &amp; Azure
              </span>
            </div>

            <Link
              href={projectHref}
              className="block text-2xl md:text-3xl font-bold text-foreground group-hover:text-accent transition-colors mb-3"
            >
              {project.name}
            </Link>

            <p className="text-muted-foreground mb-5 leading-relaxed text-sm md:text-base">
              {previewText}
            </p>

            {/* Concrete Retrieval & Latency Benchmarks */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-5">
              {BENCHMARKS.map((metric) => (
                <div
                  key={metric.label}
                  className="min-w-0 rounded-xl border border-border/70 bg-background/60 p-2.5 sm:px-3 sm:py-2.5"
                >
                  <div className="text-lg sm:text-base md:text-lg font-extrabold text-foreground font-mono">
                    {metric.value}
                  </div>
                  <div className="text-[11px] font-semibold text-foreground/90">
                    {metric.label}
                  </div>
                  <div className="text-[10px] text-muted-foreground font-mono">
                    {metric.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            {normalizedTags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-5">
                {normalizedTags.slice(0, 4).map((tag) => (
                  <span key={tag} className="pill text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-border/60">
              <Link
                href={projectHref}
                className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors inline-flex items-center gap-1"
              >
                <span>Read Case Study</span>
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
                  className="text-xs font-mono text-accent hover:underline transition-colors inline-flex items-center gap-1"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live App</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right: Switchable Architecture Diagram & UI Preview */}
        <div className="lg:col-span-6 min-w-0">
          <div className="min-w-0 rounded-xl border border-border/70 bg-background/70 p-4 sm:p-5">
            {/* Switcher Header */}
            <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-border/60">
              <div className="inline-flex rounded-lg bg-secondary/80 p-0.5 border border-border/60">
                <button
                  type="button"
                  onClick={() => setActiveTab("architecture")}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                    activeTab === "architecture"
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Layers className="w-3 h-3 text-accent" />
                  <span>Architecture</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("preview")}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                    activeTab === "preview"
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Monitor className="w-3 h-3 text-accent" />
                  <span>UI Preview</span>
                </button>
              </div>

              <span className="text-[10px] font-mono text-muted-foreground hidden sm:inline">
                Vercel → Azure Container Apps
              </span>
            </div>

            {activeTab === "architecture" ? (
              <div className="space-y-3 min-w-0">
                {stages ? (
                  <div className="relative pl-5 space-y-2.5 border-l border-border/80 ml-2 min-w-0">
                    {stages.map((stage, stageIdx) => {
                      const cleanTitle = stage.title.replace(/^\d+\.\s*/, "");
                      const summaryItem = stage.items?.[0] ?? "";
                      return (
                        <div key={stage.title} className="relative min-w-0">
                          <span className="absolute -left-[25px] top-1 w-4 h-4 rounded-full bg-card border border-accent/70 text-[10px] font-mono font-bold text-accent flex items-center justify-center">
                            {stageIdx + 1}
                          </span>
                          <div className="min-w-0 rounded-lg border border-border/60 bg-card/80 px-3 py-2">
                            <div className="text-xs font-semibold text-foreground break-words">
                              {cleanTitle}
                            </div>
                            {summaryItem && (
                              <div className="text-[11px] text-muted-foreground break-words mt-0.5">
                                {summaryItem}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-xs text-muted-foreground py-6 text-center break-words">
                    React 19 (Vercel) → FastAPI + LangGraph (Azure) → Pinecone + Jina → Gemini
                  </div>
                )}

                <div className="min-w-0 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/50 text-[10px] font-mono text-muted-foreground">
                  <span className="inline-flex items-center gap-1 min-w-0 break-words">
                    <Cpu className="w-3 h-3 text-accent shrink-0" />
                    <span>LangGraph recursion_limit=10</span>
                  </span>
                  <span className="break-words">Guest Demo: 5 req/hr · SymPy Math</span>
                </div>
              </div>
            ) : (
              <ChatPreview />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
