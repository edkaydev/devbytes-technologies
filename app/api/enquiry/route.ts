import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MAX = {
  name: 120,
  business: 160,
  email: 254,
  phone: 40,
  businessType: 80,
  area: 80,
  challenge: 2000,
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+\d][\d\s().-]{6,}$/;

const rateLimit = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(key: string) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const current = rateLimit.get(key);
  if (!current || current.resetAt <= now) {
    rateLimit.set(key, { count: 1, resetAt: now + windowMs });
    if (rateLimit.size > 200) {
      for (const [mapKey, entry] of rateLimit) {
        if (entry.resetAt <= now) rateLimit.delete(mapKey);
      }
    }
    return false;
  }
  current.count += 1;
  return current.count > 5;
}

function readString(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, code: "invalid_request", message: "The request could not be read. Please try again." },
      { status: 400 },
    );
  }

  if (readString(body.website, 100)) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const name = readString(body.name, MAX.name);
  const business = readString(body.business, MAX.business);
  const email = readString(body.email, MAX.email);
  const phone = readString(body.phone, MAX.phone);
  const businessType = readString(body.businessType, MAX.businessType);
  const area = readString(body.area, MAX.area);
  const challenge = readString(body.challenge, MAX.challenge);

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Name is required.";
  if (!email) {
    errors.email = "Email is required.";
  } else if (!emailPattern.test(email)) {
    errors.email = "Please provide a valid email address.";
  }
  if (phone && !phonePattern.test(phone)) {
    errors.phone = "Please provide a valid phone or WhatsApp number.";
  }
  if (!challenge) {
    errors.challenge = "Please describe the challenge.";
  } else if (challenge.length < 10) {
    errors.challenge = "Please add a little more detail.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        code: "validation_error",
        message: "Please check the highlighted fields and try again.",
        errors,
      },
      { status: 400 },
    );
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        code: "rate_limited",
        message: "Too many enquiries from this connection. Please wait a few minutes or send your enquiry via WhatsApp.",
      },
      { status: 429 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    return NextResponse.json(
      {
        ok: false,
        code: "not_configured",
        message:
          "Your details are still here — send them directly using the options below.",
      },
      { status: 503 },
    );
  }

  const text = [
    "New business enquiry from the OneShift Agency website",
    "",
    `Name: ${name}`,
    `Business: ${business || "Not provided"}`,
    `Email: ${email}`,
    `Phone / WhatsApp: ${phone || "Not provided"}`,
    `Business type: ${businessType || "Not provided"}`,
    `Area where help is needed: ${area || "Not provided"}`,
    "",
    "Challenge:",
    challenge,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: to
          .split(",")
          .map((address) => address.trim())
          .filter(Boolean),
        reply_to: email,
        subject: `New business enquiry — ${business || name}`,
        text,
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          ok: false,
          code: "send_failed",
          message:
            "We couldn't send your enquiry right now. Please try again, or send it directly using WhatsApp or email.",
        },
        { status: 502 },
      );
    }
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "send_failed",
        message:
          "We couldn't reach the email service. Please try again, or send your enquiry directly using WhatsApp or email.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
