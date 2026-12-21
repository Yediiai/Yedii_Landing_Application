import { NextResponse } from "next/server";
import { isValidEmail, normalizeEmail, type NewsletterAction } from "@/lib/newsletter";

function getBackendBaseUrl(): string | null {
  const raw = (
    process.env.YEDII_BACKEND_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    ""
  )
    .trim()
    .replace(/^["']|["']$/g, "")
    .trim();
  if (!raw) return null;
  const candidate = raw.replace(/\/+$/, "").replace(/\/api\/v[123]$/, "");
  if (/^https?:\/\//i.test(candidate)) {
    return candidate;
  }
  return null;
}

export async function POST(request: Request) {
  let body: { email?: unknown; action?: unknown; consent?: unknown; token?: unknown };
  try {
    body = (await request.json()) as {
      email?: unknown;
      action?: unknown;
      consent?: unknown;
      token?: unknown;
    };
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const action: NewsletterAction =
    body.action === "unsubscribe" ? "unsubscribe" : "subscribe";
  const token = typeof body.token === "string" && body.token.trim() ? body.token.trim() : undefined;

  if (action === "subscribe") {
    if (body.consent !== true) {
      return NextResponse.json(
        { error: "Please confirm your marketing consent before subscribing." },
        { status: 400 },
      );
    }
    if (typeof body.email !== "string" || !isValidEmail(body.email)) {
      return NextResponse.json(
        { error: "Please enter a valid work email address." },
        { status: 400 },
      );
    }
  } else if (!token && (typeof body.email !== "string" || !isValidEmail(body.email))) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const email = typeof body.email === "string" && body.email.trim() ? normalizeEmail(body.email) : "";
  const backendUrl = getBackendBaseUrl();

  if (!backendUrl) {
    return NextResponse.json(
      { error: "Newsletter backend API URL is not configured." },
      { status: 500 },
    );
  }

  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const userAgent = request.headers.get("user-agent");
    const payload =
      action === "subscribe"
        ? { email, consent: true, source: "WEBSITE" }
        : token
          ? { token }
          : { email };

    const upstream = await fetch(`${backendUrl}/api/v3/newsletter/${action}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(forwardedFor ? { "x-forwarded-for": forwardedFor } : {}),
        ...(userAgent ? { "user-agent": userAgent } : {}),
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });

    const upstreamJson = (await upstream.json().catch(() => ({}))) as {
      success?: boolean;
      message?: string;
      error?: string;
      data?: { email?: string; status?: string };
    };

    if (!upstream.ok) {
      return NextResponse.json(
        {
          error:
            upstreamJson.message ||
            upstreamJson.error ||
            "Unable to process your newsletter request.",
        },
        { status: upstream.status },
      );
    }

    return NextResponse.json({
      ok: true,
      email: upstreamJson.data?.email || email,
      status: upstreamJson.data?.status,
      action,
      message:
        upstreamJson.message ||
        (action === "subscribe"
          ? "Please check your inbox to confirm your newsletter subscription."
          : "You have been unsubscribed from Yedii marketing communications."),
    });
  } catch {
    return NextResponse.json(
      { error: "Newsletter service is temporarily unavailable. Please try again." },
      { status: 503 },
    );
  }
}
