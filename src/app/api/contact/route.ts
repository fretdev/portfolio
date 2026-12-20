import { Resend } from "resend";
import { z } from "zod";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters for your name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .max(254, "Email address is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters in your message.")
    .max(3000, "Message must be 3000 characters or fewer."),
  website: z.string().max(200).optional().default(""),
});

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  let rawBody: unknown;

  try {
    rawBody = await request.json();
  } catch {
    return Response.json(
      {
        ok: false,
        error: "Invalid request payload. Please try submitting the form again.",
      },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(rawBody);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return Response.json(
      {
        ok: false,
        error: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const { name, email, message, website } = parsed.data;

  // Honeypot check: silently accept bot submissions without sending email
  if (website.trim().length > 0) {
    return Response.json(
      {
        ok: true,
        message: "Thank you for reaching out. Your message has been received.",
      },
      { status: 200 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const destinationEmail = process.env.CONTACT_EMAIL?.trim();
  const fromAddress =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Portfolio Contact <onboarding@resend.dev>";

  if (
    !apiKey ||
    !destinationEmail ||
    apiKey === "re_your_resend_api_key_here"
  ) {
    return Response.json(
      {
        ok: false,
        error:
          "Email delivery is not configured yet. Please copy my email address or use the direct email option below.",
      },
      { status: 503 }
    );
  }

  try {
    const resend = new Resend(apiKey);
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

    const { data, error } = await resend.emails.send({
      from: fromAddress,
      to: [destinationEmail],
      replyTo: email,
      subject: `Portfolio Inquiry from ${name}`,
      text: [
        "New Portfolio Inquiry",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background-color: #141311; color: #f0ede5; padding: 32px;">
          <div style="max-width: 560px; margin: 0 auto; background-color: #1d1b18; border: 1px solid #353027; border-radius: 16px; padding: 28px;">
            <p style="margin: 0 0 8px; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: #b69a68;">
              Portfolio Inquiry
            </p>
            <h1 style="margin: 0 0 20px; font-size: 22px; font-weight: 700; color: #f0ede5;">
              New message from ${safeName}
            </h1>
            <div style="margin-bottom: 20px; padding: 14px 16px; background-color: #141311; border: 1px solid #353027; border-radius: 10px;">
              <p style="margin: 0 0 6px; font-size: 13px; color: #a7a196;">
                <strong style="color: #f0ede5;">Sender:</strong> ${safeName}
              </p>
              <p style="margin: 0; font-size: 13px; color: #a7a196;">
                <strong style="color: #f0ede5;">Reply To:</strong>
                <a href="mailto:${safeEmail}" style="color: #cbb486; text-decoration: none;">${safeEmail}</a>
              </p>
            </div>
            <div style="font-size: 15px; line-height: 1.65; color: #f0ede5;">
              ${safeMessage}
            </div>
          </div>
        </div>
      `,
    });

    if (error) {
      return Response.json(
        {
          ok: false,
          error:
            "Unable to deliver your message right now. Please try again shortly or use direct email below.",
        },
        { status: 502 }
      );
    }

    return Response.json(
      {
        ok: true,
        id: data?.id,
        message: "Thank you for reaching out. Your message has been sent.",
      },
      { status: 200 }
    );
  } catch {
    return Response.json(
      {
        ok: false,
        error:
          "Something went wrong while sending your message. Please try again or reach out directly by email.",
      },
      { status: 500 }
    );
  }
}
