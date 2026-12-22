import { NextResponse } from "next/server";

interface ConsultationPayload {
  fullName?: string;
  email?: string;
  phone?: string;
  city?: string;
  interest?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ConsultationPayload;
    const fullName = body.fullName?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const city = body.city?.trim() || "Noida";
    const interest = body.interest?.trim() || "Residential";

    if (fullName.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your full name." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!/^[+\d\s-]{8,16}$/.test(phone)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid contact number." },
        { status: 400 }
      );
    }

    // In production, persist to CRM / database and dispatch advisor email alert.
    const referenceId = `IXC-${Date.now().toString().slice(-6)}`;

    return NextResponse.json({
      ok: true,
      referenceId,
      message: `Thank you, ${fullName}. Our ${city} ${interest.toLowerCase()} desk will contact you within 30 minutes during business hours.`,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
