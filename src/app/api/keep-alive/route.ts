import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const startTime = Date.now();

  const authHeader = req.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;
  if (
    (process.env.NODE_ENV === "production" && !cronSecret) ||
    (cronSecret && authHeader !== `Bearer ${cronSecret}`)
  ) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let dbConnected = true;
  let dbStatus = "connected";
  let dbLatencyMs = 0;

  try {
    const dbStart = Date.now();
    // Lightweight database ping query to keep Supabase pooler active
    await prisma.$queryRaw`SELECT 1`;
    dbLatencyMs = Date.now() - dbStart;
  } catch (err) {
    console.error("Keep-alive database check failed:", err);
    dbConnected = false;
    dbStatus = "error";
  }

  const responseTimeMs = Date.now() - startTime;

  return NextResponse.json(
    {
      status: dbConnected ? "alive" : "degraded",
      message: dbConnected
        ? "Server and database keep-alive heartbeat successful"
        : "Server is alive but database check failed",
      timestamp: new Date().toISOString(),
      database: {
        status: dbStatus,
        latencyMs: dbLatencyMs,
      },
      responseTimeMs,
      uptimeSeconds: Math.floor(process.uptime()),
    },
    {
      status: dbConnected ? 200 : 503,
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
        "X-Keep-Alive": dbConnected ? "healthy" : "degraded",
      },
    }
  );
}

export async function HEAD(req: NextRequest) {
  return GET(req);
}

