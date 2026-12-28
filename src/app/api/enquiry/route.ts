import { NextResponse } from "next/server";

interface EnquiryPayload {
  fullName?: string;
  companyName?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryPayload;
    const errors: Record<string, string> = {};

    const fullName = (body.fullName ?? "").trim();
    const companyName = (body.companyName ?? "").trim();
    const email = (body.email ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const service = (body.service ?? "").trim();
    const message = (body.message ?? "").trim();

    if (fullName.length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (!companyName) {
      errors.companyName = "Please enter your company name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Please enter a valid email address.";
    }
    const cleanedPhone = phone.replace(/[\s\-()]/g, "");
    if (cleanedPhone.length < 8 || !/^[+]?\d{8,15}$/.test(cleanedPhone)) {
      errors.phone = "Please enter a valid phone number.";
    }
    if (!service) {
      errors.service = "Please select a service.";
    }
    if (message.length < 15) {
      errors.message = "Please provide at least 15 characters of project details.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please correct the highlighted fields and try again.",
          errors,
        },
        { status: 400 }
      );
    }

    // Integration hook: if ENQUIRY_WEBHOOK_URL is configured in production,
    // forward the validated payload to the company CRM / mail relay.
    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
    if (webhookUrl) {
      const forwardRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          companyName,
          email,
          phone,
          service,
          message,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!forwardRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "Enquiry relay is temporarily unavailable. Please reach us directly at info@hitechenvirosolutions.com or +91 9715616589.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivered: true,
        message:
          "Thank you. Your project enquiry has been forwarded to the Hitech Enviro Solutions engineering desk.",
      });
    }

    // Clean integration-ready response when no external mail relay env var is attached yet.
    return NextResponse.json({
      ok: true,
      delivered: false,
      message:
        "Your enquiry details have been validated. For immediate engineering response, please click 'Send Copy via Email Client' or call +91 9715616589.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Invalid request payload.",
      },
      { status: 400 }
    );
  }
}
