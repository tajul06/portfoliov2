import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Create profile
  await prisma.profile.upsert({
    where: { id: "1" },
    update: {},
    create: {
      id: "1",
      name: "Md Tajul Islam",
      headline: "Software Developer",
      bio: `I engineer applied AI systems, retrieval-augmented generation (RAG) pipelines, and full-stack applications with FastAPI, React, and Next.js.

Lately I've been focused on local-first voice agents (Whisper.cpp, Llama.cpp, Kokoro TTS on Vulkan), multi-stage document Q&A with vector search and cross-encoder reranking, and few-shot computer vision pipelines for defect detection and aerial tracking.`,
      email: "md.tajul2000@gmail.com",
      photoUrl: "/avatar.png",
      githubUrl: "https://github.com/tajul06",
      linkedinUrl: "https://linkedin.com/in/tajul06/",
      location: "Dhaka, Bangladesh",
      phone: "+880 1535 209226",
    },
  });

  // Clean up and recreate projects
  await prisma.project.deleteMany({});
  await prisma.project.createMany({
    data: [
      {
        name: "TalkBuddy",
        description: `Local-first voice agent with ~3s latency on AMD Vulkan GPU using Whisper.cpp, Llama 3.2, and Kokoro TTS.`,
        overview: JSON.stringify({
          problem: "Cloud-based voice assistants suffer from latency bottlenecks and raise serious privacy concerns by transmitting private audio over the internet.",
          solution: "A 100% local-first conversational voice agent running entirely on consumer hardware (AMD Vulkan GPU) with ~3s time-to-first-audio.",
          features: [
            "Local GPU-accelerated STT via whisper.cpp with Vulkan offload",
            "Streaming local LLM responses using Llama 3.2 3B",
            "High-quality local TTS with Kokoro-82M",
            "Three-layer persistent memory system (turns, session summaries, facts)",
          ],
        }),
        challenges: JSON.stringify({
          // NOTE TO USER: Replace placeholders with specific project claims/numbers
          pairs: [
            {
              challenge: "<REPLACE: specific problem, e.g. High latency in CPU fallback speech synthesis>",
              resolution: "<REPLACE: specific fix and measurable result, e.g. Ported execution to Vulkan GPU compute, bringing TTFA under 3 seconds>",
            },
          ],
        }),
        architecture: JSON.stringify({
          stages: [
            {
              title: "1. Audio Input",
              items: [
                "Microphone capture -> Web Audio API",
                "Silero VAD v5 for speech endpoint detection",
                "Binary audio frames streamed over WebSocket",
              ],
            },
            {
              title: "2. Speech-to-Text",
              items: [
                "whisper.cpp with Vulkan GPU offloading",
                "Faster-whisper fallback for CPU-only machines",
                "260-450ms latency on Whisper small GPU",
              ],
            },
            {
              title: "3. LLM Reasoning",
              items: [
                "Llama 3.2 3B via external llama-server on :8080",
                "-ngl -1 flag for full Vulkan GPU offload",
                "620-950ms time to first token",
                "Three-layer memory: short-term, summaries, long-term facts",
              ],
            },
            {
              title: "4. Text-to-Speech",
              items: [
                "Kokoro-82M TTS at 24kHz",
                "Multi-voice support (af_heart, af_sky, af_bella, and more)",
                "100-180ms synthesis latency",
              ],
            },
            {
              title: "5. Output & API",
              items: [
                "Binary audio frames streamed to speaker",
                "REST API: /health, /voice/chat, /text/chat, /text/chat/stream",
                "Session and memory management endpoints",
              ],
            },
          ],
          techStack: ["Python", "FastAPI", "React", "Vulkan", "Whisper.cpp", "Llama.cpp", "Voice AI", "WebSocket"],
        }),
        repoUrl: "https://github.com/tajul06/talkbuddy",
        tags: ["Python", "FastAPI", "React", "Vulkan", "Whisper.cpp", "Llama.cpp", "Voice AI", "WebSocket"],
        sortOrder: 0,
        visible: true,
      },
      {
        name: "AI Sensei",
        description: `Authenticated PDF study assistant with RAG for grounded Q&A, built with LangGraph, Pinecone, and Gemini.`,
        overview: JSON.stringify({
          problem: "Students waste time searching long PDFs for answers, and general chatbots answer without grounding in the student's own material or verifying symbolic math.",
          solution: "An authenticated study assistant hosted on Vercel (React 19) and Azure Container Apps (FastAPI + LangGraph): upload PDFs per subject, ask questions, and get answers grounded in your textbooks with KaTeX math and clickable PDF page citations.",
          features: [
            "Bounded LangGraph StateGraph (recursion_limit=10) with NVIDIA NIM query routing & SymPy math evaluation",
            "Two-stage retrieval: Pinecone dense search + score-preserving Jina AI reranking (Hit@5: 0.625, Faithfulness: 97.4%)",
            "Hybrid PDF ingestion: PyMuPDF4LLM + Gemini Vision at 150 DPI for math-heavy & diagram pages",
            "Instant Guest Demo Mode (5 req/hr) + Supabase email/Google OAuth & persistent session history",
          ],
          liveUrl: "https://ai-sensei-lime.vercel.app",
        }),
        challenges: JSON.stringify({
          pairs: [
            {
              challenge: "Baseline dense vector retrieval (Hit@5 = 0.562) missed exact textbook derivations on dense STEM PDFs, while adding a cross-encoder reranker increased end-to-end latency.",
              resolution: "Added score-preserving Jina AI reranking over top-k Pinecone candidates, lifting Hit@5 to 0.625 (+11.2% relative) with 97.4% faithfulness & refusal accuracy (n = 38 evals) at a +0.81s latency trade-off (5.63s → 6.44s).",
            },
            {
              challenge: "Unbounded agent loops and open guest access risk runaway LLM token costs and API rate-limit exhaustion.",
              resolution: "Bounded the LangGraph StateGraph at recursion_limit=10, offloaded symbolic math to local SymPy evaluate_math, and enforced a 5 req/hr guest JWT quota alongside per-user Supabase rate checks.",
            },
          ],
        }),
        link: "https://ai-sensei-lime.vercel.app",
        architecture: JSON.stringify({
          stages: [
            {
              title: "1. Ingestion & Vision OCR",
              items: [
                "PyMuPDF4LLM + Gemini Vision at 150 DPI for math/diagram pages",
                "RecursiveCharacterTextSplitter + batched Gemini embeddings",
                "Pinecone vector storage namespaced per user + subject",
              ],
            },
            {
              title: "2. LangGraph Agent & Reranking",
              items: [
                "Bounded StateGraph (recursion_limit=10) with NVIDIA NIM router",
                "search_textbook: Pinecone retrieval + Jina AI reranker (Hit@5: 0.625)",
                "Local SymPy evaluate_math tool for deterministic algebra/calculus",
              ],
            },
            {
              title: "3. Streaming Synthesis",
              items: [
                "Google Gemini final synthesis streamed token-by-token",
                "LangGraph v2 status events + KaTeX math + clickable page citations",
                "97.4% faithfulness & 97.4% refusal accuracy across 38 evals",
              ],
            },
            {
              title: "4. Vercel & Azure Deployment",
              items: [
                "React 19 + TypeScript + Vite frontend deployed on Vercel",
                "FastAPI Python 3.14 container on Azure Container Apps (ghcr.io CI/CD)",
                "Supabase JWT auth, Guest Mode (5/hr), and persistent chat history",
              ],
            },
          ],
          techStack: ["FastAPI", "LangGraph", "Pinecone", "Google Gemini", "NVIDIA NIM", "Jina AI", "React 19", "Supabase"],
        }),
        repoUrl: "https://github.com/tajul06/AI-Sensei",
        tags: ["Python", "FastAPI", "React", "LangGraph", "RAG", "Pinecone", "Gemini", "TypeScript"],
        sortOrder: 1,
        visible: true,
      },
      {
        name: "EduChat",
        description: `Offline educational assistant chatbot for students without internet access. Built with Flask, FAISS vector database, and Sentence-Transformers for local semantic search. CSE299 project.`,
        architecture: JSON.stringify({
          stages: [
            {
              title: "1. Document Ingestion",
              items: [
                "Sliding-window chunking with token overlap (preserves context across boundaries)",
                "sentence-transformers/all-MiniLM-L6-v2 embeddings (384-dim)",
                "FAISS IndexFlatIP for cosine similarity search",
              ],
            },
            {
              title: "2. Retrieval",
              items: [
                "Query embedding via same sentence-transformer model",
                "FAISS k-NN search (top-k=5) with inner product scoring",
                "Rolling context window assembles retrieved chunks + prior exchange history",
              ],
            },
            {
              title: "3. Generation",
              items: [
                "Llama 3.1 local inference (llama.cpp / GGUF)",
                "Constrained to CPU-only - no GPU or API key required",
                "Multi-turn conversation with coherent history",
              ],
            },
            {
              title: "4. Offline Operation",
              items: [
                "100% offline operation with local embeddings (Sentence-Transformers)",
                "FAISS vector store for fast similarity search",
                "Zero internet dependency, no API keys",
                "Simple Flask web interface for Q&A",
              ],
            },
          ],
          techStack: ["Flask", "FAISS", "Sentence-Transformers", "Llama 3.1", "Python"],
        }),
        repoUrl: "https://github.com/tajul06/Edu_Chat",
        tags: ["Python", "Flask", "FAISS", "Sentence-Transformers", "Llama", "Offline AI"],
        sortOrder: 2,
        visible: true,
      },
      {
        name: "Fabric Inspection Prototype",
        description: `Adaptive few-shot learning framework for automated fabric defect detection and inspection. Built as BSc thesis project (CSE499) exploring multiple deep learning approaches for textile quality assurance.`,
        architecture: JSON.stringify({
          stages: [
            {
              title: "1. Model Selection",
              items: [
                "ResNet50 + EfficientNet with PatchCore anomaly detection",
                "WinCLIP few-shot learning (5 examples)",
                "Prototypical Networks (5 reference images per defect type)",
              ],
            },
            {
              title: "2. Model Training",
              items: [
                "PatchCore models: 22 variations trained on AITEX, TILDA, ZJU-Leaper datasets",
                "Few-shot training: 5 images per defect type",
                "Prototypical Networks: 94.4% accuracy (woven), 78.2% (knitted)",
              ],
            },
            {
              title: "3. Anomaly Detection",
              items: [
                "96.8% AUROC on woven anomaly detection (22 PatchCore models, anomalib)",
                "98.98% F1 on fabric-type classification (ResNet-50)",
                "5-reference-image few-shot classifier enables new defect types",
              ],
            },
            {
              title: "4. Pipeline Implementation",
              items: [
                "5-stage pipeline: Type classification -> Pattern recognition -> Anomaly detection -> Defect typing -> Severity scoring",
                "Flask dashboard with live camera capture and Pass/Hold/Reject scoring",
                "Real-time processing for textile quality assurance",
              ],
            },
            {
              title: "5. Results & Metrics",
              items: [
                "96.8% AUROC on woven anomaly detection (9.9 points above fabric-level baseline)",
                "98.98% F1 on fabric-type classification (ResNet-50)",
                "Few-shot classifier trained on just 5 reference images per defect type",
              ],
            },
          ],
          techStack: ["Python", "PyTorch", "anomalib", "EasyFSL", "OpenCV", "CLAHE", "ResNet50", "EfficientNet", "scikit-learn", "Flask"],
        }),
        repoUrl: "https://github.com/tajul06/fabric-inspection-prototype",
        tags: ["Python", "PyTorch", "Computer Vision", "Few-Shot Learning", "PatchCore", "CLIP", "Flask"],
        sortOrder: 3,
        visible: true,
      },
      {
        name: "Drone Detection Pipeline (VisDrone)",
        description: `Multi-phase aerial computer vision pipeline for human and car detection/tracking in drone footage. Analyzed 6,471 frames from the VisDrone2019 dataset.`,
        architecture: JSON.stringify({
          stages: [
            {
              title: "1. Detection Models",
              items: [
                "YOLO26s-OBB: 0.838 mAP50 (best overall)",
                "YOLO11s: 0.793 mAP50",
                "RT-DETR: 0.738 mAP50",
              ],
            },
            {
              title: "2. Tracking Algorithms",
              items: [
                "BoT-SORT: 49.3% MOTA, 55.6% IDF1",
                "ByteTrack: 48.7% MOTA, 52.1% IDF1",
              ],
            },
            {
              title: "3. Evaluation Results",
              items: [
                "YOLO26s-OBB achieved highest mAP50 (0.838) and precision (0.806)",
                "Detected 52,518 humans and 25,842 cars across test set",
                "Average crowd density: 8.1 humans and 4.0 cars per frame",
                "Analyzed 6,471 frames from VisDrone2019 dataset",
              ],
            },
            {
              title: "4. Implementation",
              items: [
                "Multi-phase aerial computer vision pipeline",
                "Comprehensive evaluation of SOTA detection and tracking methods",
                "Built for aerial surveillance applications",
              ],
            },
          ],
          techStack: ["Python", "YOLO", "RT-DETR", "BoT-SORT", "ByteTrack", "OpenCV"],
        }),
        repoUrl: "https://github.com/tajul06/Visdrone-Human-and-Car-Detection-Pipeline",
        tags: ["Python", "YOLO", "Computer Vision", "Object Detection", "Tracking", "Drone", "VisDrone"],
        sortOrder: 4,
        visible: true,
      },
    ],
    skipDuplicates: true,
  });

  // Create hobbies
  await prisma.hobby.deleteMany({});
  await prisma.hobby.createMany({
    data: [
      { name: "Coding Side Projects", icon: "💻", sortOrder: 0 },
      { name: "Reading Tech Blogs", icon: "📚", sortOrder: 1 },
      { name: "Watching Anime", icon: "🎬", sortOrder: 2 },
      { name: "Playing Chess", icon: "♟️", sortOrder: 3 },
    ],
    skipDuplicates: true,
  });

  // Create anime list
  await prisma.anime.deleteMany({});
  await prisma.anime.createMany({
    data: [
      { title: "Attack on Titan", status: "Completed", rating: 10, sortOrder: 0 },
      { title: "Demon Slayer", status: "Completed", rating: 9, sortOrder: 1 },
      { title: "Jujutsu Kaisen", status: "Watching", rating: null, sortOrder: 2 },
      { title: "One Punch Man", status: "Plan to Watch", rating: null, sortOrder: 3 },
    ],
    skipDuplicates: true,
  });

  // Create books
  await prisma.book.deleteMany({});
  await prisma.book.createMany({
    data: [
      { title: "Deep Learning", author: "Ian Goodfellow", status: "Read", rating: 9, sortOrder: 0 },
      { title: "Hands-On Machine Learning", author: "Aurelien Geron", status: "Read", rating: 10, sortOrder: 1 },
      { title: "Designing Machine Learning Systems", author: "Chip Huyen", status: "Reading", rating: null, sortOrder: 2 },
      { title: "Clean Code", author: "Robert C. Martin", status: "Want to Read", rating: null, sortOrder: 3 },
    ],
    skipDuplicates: true,
  });

  // Create skills
  await prisma.skill.deleteMany({});
  await prisma.skill.createMany({
    data: [
      { name: "Python", group: "Languages", sortOrder: 0 },
      { name: "SQL", group: "Languages", sortOrder: 1 },
      { name: "PyTorch", group: "Deep Learning", sortOrder: 2 },
      { name: "YOLO", group: "Computer Vision", sortOrder: 3 },
      { name: "LangChain", group: "LLM/NLP", sortOrder: 4 },
      { name: "RAG", group: "LLM/NLP", sortOrder: 5 },
      { name: "Flask", group: "Web Development", sortOrder: 6 },
      { name: "React", group: "Web Development", sortOrder: 7 },
      { name: "Next.js", group: "Web Development", sortOrder: 8 },
    ],
    skipDuplicates: true,
  });

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });