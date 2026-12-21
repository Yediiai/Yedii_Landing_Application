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
      { error: "LLM catalog backend API URL is not configured." },
      { status: 500 },
    );
  }

  const { searchParams } = new URL(request.url);
  const query = new URLSearchParams();
  const type = searchParams.get("type")?.trim();
  const providerId = searchParams.get("providerId")?.trim();
  const provider = searchParams.get("provider")?.trim();

  if (type) query.set("type", type);
  if (providerId) query.set("providerId", providerId);
  if (provider) query.set("provider", provider);

  const qs = query.toString() ? `?${query.toString()}` : "";

  try {
    const upstream = await fetch(`${backendUrl}/api/v3/llm/catalog${qs}`, {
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
        { error: json.message || json.error || "Unable to fetch LLM catalog." },
        { status: upstream.status },
      );
    }

    return NextResponse.json({
      success: true,
      data: Array.isArray(json.data) ? json.data : [],
    });
  } catch {
    return NextResponse.json(
      { error: "LLM catalog service is temporarily unavailable." },
      { status: 503 },
    );
  }
}
