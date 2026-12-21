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

export async function GET() {
  const backendUrl = getBackendBaseUrl();

  if (!backendUrl) {
    return NextResponse.json(
      { error: "Pricing backend API URL is not configured." },
      { status: 500 },
    );
  }

  try {
    const upstream = await fetch(`${backendUrl}/api/v3/plans`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    const upstreamJson = (await upstream.json().catch(() => ({}))) as {
      success?: boolean;
      message?: string;
      error?: string;
      data?: unknown;
    };

    if (!upstream.ok) {
      return NextResponse.json(
        {
          error:
            upstreamJson.message ||
            upstreamJson.error ||
            "Unable to fetch plans.",
        },
        { status: upstream.status },
      );
    }

    return NextResponse.json({
      success: true,
      data: Array.isArray(upstreamJson.data) ? upstreamJson.data : [],
    });
  } catch {
    return NextResponse.json(
      { error: "Pricing service is temporarily unavailable." },
      { status: 503 },
    );
  }
}
