import { after, NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { pushWebsiteFormToGHL } from "@/lib/ghl-website-form";
import { sendSignupConfirmation } from "@/lib/website-signup-email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const resend = new Resend(process.env.RESEND_API_KEY);

// Where all form leads get emailed (Josh, Nov 24 2026: Dave and Josh only).
const TO_EMAILS = ["dave@creativecowboys.co", "josh@creativecowboys.co"];

// `source` sent by the Black Friday landing page form (FORM_NAME in src/app/black-friday/content.ts).
const BLACK_FRIDAY_SOURCE = "Black Friday Free Website";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      name, 
      email, 
      phone, 
      company, 
      business, 
      message, 
      service, 
      industry, 
      source,
      website_url, // Honeypot
      elapsed_ms // How long the form was open before submitting
    } = body;

    // Spam bots get a fake success so they don't retry or adapt.
    const blockAsSpam = (reason: string, detail?: unknown) => {
      console.log(`Spam submission blocked (${reason}):`, detail ?? "");
      return NextResponse.json({ success: true });
    };

    // 1. Honeypot check (Spam prevention)
    if (website_url && website_url.trim() !== "") {
      return blockAsSpam("honeypot", website_url);
    }

    // 2. Time trap — bots submit near-instantly; a real person can't fill this out in under 3s.
    if (typeof elapsed_ms === "number" && elapsed_ms >= 0 && elapsed_ms < 3000) {
      return blockAsSpam("too fast", `${elapsed_ms}ms`);
    }

    // 3. Gibberish check — bots fill every field with random strings like "SyphXBHZLCUKIflRNIGgH".
    // Real names/words alternate vowels; long vowel-less or heavily mixed-case random strings do not.
    const looksLikeGibberish = (value: unknown) => {
      if (typeof value !== "string") return false;
      const v = value.trim();
      if (v.length < 8 || v.includes(" ")) return false; // only judge long single tokens
      const vowelRatio = (v.match(/[aeiou]/gi)?.length ?? 0) / v.length;
      const caseFlips = (v.match(/[a-z][A-Z]/g)?.length ?? 0);
      return vowelRatio < 0.2 || caseFlips >= 4;
    };
    if (looksLikeGibberish(name) && (looksLikeGibberish(company) || looksLikeGibberish(business) || looksLikeGibberish(message))) {
      return blockAsSpam("gibberish", name);
    }

    // 4. Server-side validation
    if (!name || !name.trim() || !email || !email.trim()) {
      return NextResponse.json(
        { error: "Required fields missing: Name and Email are required." },
        { status: 400 }
      );
    }

    // Every lead needs a number we can call (Josh, Nov 30 2026). All forms that post here
    // require it too; this is the backstop.
    const phoneDigits = typeof phone === "string" ? phone.replace(/\D/g, "") : "";
    if (phoneDigits.length < 10) {
      return NextResponse.json(
        { error: "Required fields missing: a phone number with the area code is required." },
        { status: 400 }
      );
    }

    // If it's a proposal modal form, also require service
    const isProposal = source && source.includes("Homepage Popup");
    if (isProposal && (!service || service.trim() === "" || service === "Select a service...")) {
      return NextResponse.json(
        { error: "Required fields missing: Service selection is required." },
        { status: 400 }
      );
    }

    // 3. Subject line formatting
    let subject = `New Contact Form Submission — ${name}`;
    if (isProposal) {
      subject = `New proposal request — ${name} (${service})`;
    } else if (industry) {
      subject = `🔥 New ${industry} AI Lead — ${name}`;
    } else if (source === BLACK_FRIDAY_SOURCE) {
      // Labelled so these stand out from ordinary contact-form mail in the inbox.
      const biz = typeof (company || business) === "string" ? String(company || business).trim() : "";
      subject = `Black Friday lead: ${name}${biz ? ` (${biz})` : ""}`;
    }

    // 4. Build HTML table
    const htmlLines: string[] = [
      `<h2 style="margin:0 0 16px;color:#F15F2A;">${subject}</h2>`,
      `<table style="border-collapse:collapse;width:100%;max-width:560px;">`,
    ];

    const addRow = (label: string, value: string | undefined) => {
      if (!value) return;
      htmlLines.push(
        `<tr>
          <td style="padding:8px 12px;border:1px solid #eee;font-weight:600;width:140px;color:#333;">${label}</td>
          <td style="padding:8px 12px;border:1px solid #eee;color:#555;">${value}</td>
        </tr>`
      );
    };

    addRow("Name", name);
    addRow("Email", email);
    addRow("Phone", phone);
    addRow("Company/Business", company || business);
    addRow("Service Requested", service);
    addRow("Industry context", industry);
    addRow("Traffic Source", source);
    addRow("Message details", message);

    htmlLines.push("</table>");
    htmlLines.push(
      `<p style="margin:24px 0 0;font-size:12px;color:#999;">Sent from creativecowboys.co at ${new Date().toLocaleString("en-US", { timeZone: "America/New_York" })}</p>`
    );

    const { error } = await resend.emails.send({
      from: "Creative Cowboys <howdy@creativecowboys.co>",
      to: TO_EMAILS,
      replyTo: email || undefined,
      subject,
      html: htmlLines.join("\n"),
    });

    if (error) {
      console.error("Resend error:", JSON.stringify(error));
      return NextResponse.json({ error: "Failed to send email", details: error }, { status: 500 });
    }

    // Mirror the lead into GoHighLevel (tag website-form, Lead Source "Website form") so it shows on the
    // sales desk — only once the desk is on GHL (LEADS_BACKEND=ghl, or WEBSITE_FORMS_TO_GHL=on); until
    // then this is a no-op and the form behaves exactly as it always has. Runs AFTER the response is sent
    // (Next `after`, kept alive by the platform), so a GHL problem can never fail or slow the visitor's submit.
    const lead = {
      name: String(name), email: String(email), phone: typeof phone === "string" ? phone : undefined,
      company: typeof (company || business) === "string" ? String(company || business) : undefined,
      message: typeof message === "string" ? message : undefined, service: typeof service === "string" ? service : undefined,
      industry: typeof industry === "string" ? industry : undefined, source: typeof source === "string" ? source : undefined,
    };
    after(async () => {
      await Promise.all([
        pushWebsiteFormToGHL(lead),
        sendSignupConfirmation(resend, { name, email, source }),
      ]);
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
