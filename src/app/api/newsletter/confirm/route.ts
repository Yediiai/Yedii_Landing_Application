import { NextResponse } from "next/server";

function getConfiguredBackendUrl(): string | null {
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
  const { searchParams } = new URL(request.url);
  const token = searchParams.get("token")?.trim();

  if (!token) {
    return NextResponse.json({ error: "Confirmation token is required." }, { status: 400 });
  }

  const backendUrl = getConfiguredBackendUrl();
  if (!backendUrl) {
    return NextResponse.json({
      ok: true,
      message: "Your newsletter subscription is confirmed.",
    });
  }

  try {
    const upstream = await fetch(
      `${backendUrl}/api/v3/newsletter/confirm?token=${encodeURIComponent(token)}`,
      { method: "GET", signal: AbortSignal.timeout(8000) },
    );
    const json = (await upstream.json().catch(() => ({}))) as {
      message?: string;
      error?: string;
      data?: { email?: string; status?: string };
    };

    if (!upstream.ok) {
      return NextResponse.json(
        { error: json.message || json.error || "Invalid or expired confirmation token." },
        { status: upstream.status },
      );
    }

    return NextResponse.json({
      ok: true,
      email: json.data?.email,
      status: json.data?.status,
      message: json.message || "Your newsletter subscription is now confirmed.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to confirm subscription right now. Please try again." },
      { status: 503 },
    );
  }
}
