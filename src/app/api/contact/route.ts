import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { SITE_EMAIL } from "@/lib/constants";

// Simple in-memory IP rate limiter: max 5 requests per 15 minutes
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (ipHits.size > 500) {
    ipHits.forEach((timestamps, key) => {
      const valid = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
      if (valid.length === 0) {
        ipHits.delete(key);
      } else {
        ipHits.set(key, valid);
      }
    });
  }
  const recent = (ipHits.get(ip) ?? []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many messages sent. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    const {
      name = "",
      email = "",
      company = "",
      message = "",
      website = "",
      startedAt,
    } = body as Record<string, unknown>;

    // Honeypot check: silently accept bots without storing
    if (typeof website === "string" && website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    // Time-trap check: require startedAt and reject instant bot submissions (< 1.5s)
    if (
      typeof startedAt !== "number" ||
      !Number.isFinite(startedAt) ||
      Date.now() - startedAt < 1500
    ) {
      return NextResponse.json({ error: "Please take a moment before submitting." }, { status: 400 });
    }

    const cleanName = typeof name === "string" ? name.trim() : "";
    const cleanEmail = typeof email === "string" ? email.trim() : "";
    const cleanCompany = typeof company === "string" ? company.trim() : "";
    const cleanMessage = typeof message === "string" ? message.trim() : "";

    if (cleanName.length < 2 || cleanName.length > 100) {
      return NextResponse.json(
        { error: "Please enter your name (2–100 characters)." },
        { status: 400 }
      );
    }

    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return NextResponse.json(
        { error: "Please provide a valid email address or leave it blank." },
        { status: 400 }
      );
    }

    if (cleanCompany.length > 100) {
      return NextResponse.json(
        { error: "Company name must be under 100 characters." },
        { status: 400 }
      );
    }

    if (cleanMessage.length < 10 || cleanMessage.length > 2000) {
      return NextResponse.json(
        { error: "Message must be between 10 and 2000 characters." },
        { status: 400 }
      );
    }

    await prisma.contactMessage.create({
      data: {
        name: cleanName,
        email: cleanEmail || null,
        company: cleanCompany || null,
        message: cleanMessage,
      },
    });

    // Optional email forwarding via Resend if configured
    const resendKey = process.env.RESEND_API_KEY;
    const recipient = process.env.ADMIN_EMAIL || SITE_EMAIL;
    if (resendKey && recipient) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: [recipient],
          reply_to: cleanEmail || undefined,
          subject: `Portfolio message from ${cleanName}${cleanCompany ? ` (${cleanCompany})` : ""}`,
          text: `Name: ${cleanName}\nCompany: ${cleanCompany || "N/A"}\nEmail: ${cleanEmail || "N/A"}\n\n${cleanMessage}`,
        }),
      }).catch((err) => {
        console.error("Resend forwarding failed:", err);
      });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Unable to send message right now. Please try again later." },
      { status: 500 }
    );
  }
}
