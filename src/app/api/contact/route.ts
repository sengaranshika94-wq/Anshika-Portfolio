import { contactEmail, contactLimits, contactSubject } from "@/data/contact";

function failure(status: number) {
  return Response.json({ success: false }, { status });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host") ?? new URL(request.url).host;
  if (origin && (!URL.canParse(origin) || new URL(origin).host !== host)) {
    return failure(403);
  }
  if (Number(request.headers.get("content-length")) > 64 * 1024) return failure(413);

  const data = await request.formData().catch(() => null);
  if (!data || data.get("_honey")) return failure(400);

  const name = data.get("name");
  const email = data.get("email");
  const message = data.get("message");
  const submissionId = data.get("submissionId") ?? crypto.randomUUID();
  if (
    typeof name !== "string" || !name.trim() || name.length > contactLimits.name || /[\r\n]/.test(name) ||
    typeof email !== "string" || email.length > contactLimits.email ||
    !/^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/.test(email) ||
    typeof message !== "string" || !message.trim() || message.length > contactLimits.message ||
    typeof submissionId !== "string" || !/^[a-f0-9-]{36}$/i.test(submissionId)
  ) {
    return failure(400);
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error("Contact form requires RESEND_API_KEY");
    return failure(503);
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "User-Agent": "anshika-portfolio/1.0",
        "Idempotency-Key": `contact/${submissionId}`,
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL?.trim() || "Anshika Sengar Portfolio <onboarding@resend.dev>",
        to: [contactEmail],
        reply_to: email,
        subject: contactSubject,
        text: `From ${name.trim()} <${email}>\n\n${message.trim()}`,
      }),
      signal: AbortSignal.timeout(12000),
    });
    const result = await response.json();
    if (!response.ok || typeof result?.id !== "string" || !result.id) {
      console.error("Resend rejected contact email", response.status, result?.name);
      return failure(response.status === 429 ? 429 : 502);
    }
    return Response.json({ success: true });
  } catch (error) {
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    console.error(timedOut ? "Resend timed out" : "Resend request failed");
    return failure(timedOut ? 504 : 502);
  }
}
