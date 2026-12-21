import { NextResponse } from "next/server";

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

export async function GET(request: Request) {
  const backendUrl = getBackendBaseUrl();
  if (!backendUrl) {
    return NextResponse.json(
      { error: "LLM providers backend API URL is not configured." },
      { status: 500 },
    );
  }

  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type")?.trim();
  const qs = type ? `?type=${encodeURIComponent(type)}` : "";

  try {
    const upstream = await fetch(`${backendUrl}/api/v3/llm-providers${qs}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    const json = (await upstream.json().catch(() => ({}))) as {
      data?: unknown;
      message?: string;
      error?: string;
    };

    if (!upstream.ok) {
      return NextResponse.json(
        { error: json.message || json.error || "Unable to fetch LLM providers." },
        { status: upstream.status },
      );
    }

    return NextResponse.json({
      success: true,
      data: Array.isArray(json.data) ? json.data : [],
    });
  } catch {
    return NextResponse.json(
      { error: "LLM providers service is temporarily unavailable." },
      { status: 503 },
    );
  }
}
