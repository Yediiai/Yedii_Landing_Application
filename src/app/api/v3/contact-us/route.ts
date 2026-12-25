import { NextResponse } from "next/server";
import { env } from "@/env";

const VALID_SUBJECTS = [
  "General Inquiry",
  "Sales & Pricing",
  "Technical Support",
  "Enterprise Solutions",
  "Partnership",
  "Other",
] as const;

export async function POST(request: Request) {
  let body: {
    fullName?: unknown;
    workEmail?: unknown;
    companyName?: unknown;
    subject?: unknown;
    message?: unknown;
    website?: unknown;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const { fullName, workEmail, companyName, subject, message, website } = body;

  // Honeypot spam protection
  if (typeof website === "string" && website.trim().length > 0) {
    return NextResponse.json(
      {
        success: true,
        message: "Your message has been sent successfully.",
      },
      { status: 201 }
    );
  }

  if (typeof fullName !== "string" || !fullName.trim()) {
    return NextResponse.json(
      { error: "Full name is required." },
      { status: 400 }
    );
  }

  if (fullName.trim().length > 120) {
    return NextResponse.json(
      { error: "Full name cannot exceed 120 characters." },
      { status: 400 }
    );
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (
    typeof workEmail !== "string" ||
    !workEmail.trim() ||
    !emailPattern.test(workEmail.trim())
  ) {
    return NextResponse.json(
      { error: "A valid work email address is required." },
      { status: 400 }
    );
  }

  if (
    typeof subject !== "string" ||
    !VALID_SUBJECTS.includes(subject as (typeof VALID_SUBJECTS)[number])
  ) {
    return NextResponse.json(
      { error: "Please select a valid subject." },
      { status: 400 }
    );
  }

  if (typeof message !== "string" || message.trim().length < 10) {
    return NextResponse.json(
      { error: "Message must be at least 10 characters." },
      { status: 400 }
    );
  }

  if (message.trim().length > 5000) {
    return NextResponse.json(
      { error: "Message cannot exceed 5000 characters." },
      { status: 400 }
    );
  }

  if (!env.YEDII_BACKEND_API_URL) {
    return NextResponse.json(
      { error: "YEDII_BACKEND_API_URL is not configured." },
      { status: 500 }
    );
  }

  const payload = {
    fullName: fullName.trim(),
    workEmail: workEmail.trim().toLowerCase(),
    companyName:
      typeof companyName === "string" && companyName.trim()
        ? companyName.trim()
        : undefined,
    subject,
    message: message.trim(),
    website: "",
  };

  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const userAgent = request.headers.get("user-agent");

    const backendResponse = await fetch(
      `${env.YEDII_BACKEND_API_URL}/contact-us`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(forwardedFor ? { "x-forwarded-for": forwardedFor } : {}),
          ...(userAgent ? { "user-agent": userAgent } : {}),
        },
        body: JSON.stringify(payload),
      }
    );

    const data = await backendResponse.json().catch(() => ({}));
    return NextResponse.json(data, { status: backendResponse.status });
  } catch {
    return NextResponse.json(
      { error: "Unable to reach the server. Please try again shortly." },
      { status: 502 }
    );
  }
}
