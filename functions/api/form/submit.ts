import { z } from "astro/zod";

import { res, validateTurnstile } from "@/util";

/** Limits are mirrored as `maxlength` on the form's controls. */
const Submission = z.object({
  email: z.string().trim().max(254).pipe(z.email()),
  /** The Slack workflow routes on these exact strings. */
  form: z.enum(["Contact Us", "Sponsor Question"]),
  message: z.string().trim().min(1).max(5000),
  name: z.string().trim().min(1).max(100),
  turnstileToken: z.string().min(1).max(2048),
});

const UPSTREAM_TIMEOUT_MS = 8000;

const NOT_DELIVERED =
  "We couldn’t confirm delivery. Please try again in a moment or use the email address in the footer.";

const reply = (status: number, message: string): Response =>
  res({ message, success: status === 200 }, status);

export const onRequestPost: PagesFunction<{
  SLACK_FORM_POST_GENERIC?: string;
  TS_SECRET_KEY?: string;
}> = async ({ env, request }) => {
  if (!env.TS_SECRET_KEY || !env.SLACK_FORM_POST_GENERIC) {
    console.error("Form secrets are not configured");
    return reply(
      503,
      "This form is unavailable right now. Please use the email address in the footer.",
    );
  }

  const parsed = Submission.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    const fields = new Set(parsed.error.issues.map((issue) => issue.path[0] ?? "body"));
    if (fields.has("form") || fields.has("body")) {
      return reply(400, "Please reload the page and try sending your message again.");
    }
    if (fields.has("turnstileToken") && fields.size === 1) {
      return reply(400, "Please complete the spam check, then send your message again.");
    }
    return reply(
      400,
      "Please check your name, email address, and message, then send your message again.",
    );
  }
  const { email, form, message, name, turnstileToken } = parsed.data;

  try {
    const challenge = await validateTurnstile(
      env.TS_SECRET_KEY,
      turnstileToken,
      request.headers.get("CF-Connecting-IP"),
      AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    );
    if (!challenge.success) {
      console.error("Turnstile rejected the token", challenge["error-codes"]);
      return reply(403, "Please complete the spam check again, then resend your message.");
    }

    const posted = await fetch(env.SLACK_FORM_POST_GENERIC, {
      body: JSON.stringify({ email, form, message, name }),
      method: "POST",
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
    if (!posted.ok) {
      console.error(`Slack webhook returned ${String(posted.status)}`);
      return reply(502, NOT_DELIVERED);
    }
  } catch (error) {
    console.error("Form delivery failed", error);
    const timedOut = error instanceof DOMException && error.name === "TimeoutError";
    return reply(timedOut ? 504 : 502, NOT_DELIVERED);
  }

  return reply(200, "Message delivered");
};
