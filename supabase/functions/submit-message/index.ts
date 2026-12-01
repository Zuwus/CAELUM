
import { withSupabase } from "@supabase/server";

const MAX_BODY_LENGTH = 200;
const MAX_TITLE_LENGTH = 20;

const ALLOWED_HOSTNAMES = new Set([
  "caelumsg.vercel.app",
  "localhost",
]);

function jsonResponse(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

function containsLink(value: string) {
  return /(?:https?:\/\/|www\.|[a-z0-9-]+\.(?:com|net|org|io|ph|co))/i.test(value);
}

export default {
  fetch: withSupabase(
    { auth: "publishable" },
    async (req, ctx): Promise<Response> => {
      if (req.method !== "POST") {
        return jsonResponse("Method not allowed.", 405);
      }

      let payload: {
        title?: unknown;
        body?: unknown;
        turnstileToken?: unknown;
      };

      try {
        const rawBody = await req.text();

        if (rawBody.length > 10_000) {
          return jsonResponse("Request is too large.", 413);
        }

        payload = JSON.parse(rawBody);
      } catch {
        return jsonResponse("Invalid request body.", 400);
      }

      const title =
        typeof payload.title === "string" ? payload.title.trim() : "";

      const body =
        typeof payload.body === "string" ? payload.body.trim() : "";

      const turnstileToken =
        typeof payload.turnstileToken === "string"
          ? payload.turnstileToken
          : "";

      if (title.length > MAX_TITLE_LENGTH) {
        return jsonResponse("Title must be 20 characters or fewer.", 400);
      }

      if (!body || body.length > MAX_BODY_LENGTH) {
        return jsonResponse(
          "Message must be between 1 and 200 characters.",
          400,
        );
      }

      if (containsLink(body)) {
        return jsonResponse("Links are not allowed.", 400);
      }

      if (!turnstileToken || turnstileToken.length > 2048) {
        return jsonResponse("Please complete the verification.", 400);
      }

      const turnstileSecret = Deno.env.get("TURNSTILE_SECRET_KEY");

      if (!turnstileSecret) {
        console.error("TURNSTILE_SECRET_KEY is not configured.");
        return jsonResponse("Submission service is not configured.", 500);
      }

      // Verify the challenge with Cloudflare.
      let verification: Response;

      try {
        verification = await fetch(
          "https://challenges.cloudflare.com/turnstile/v0/siteverify",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            signal: AbortSignal.timeout(10_000),
            body: JSON.stringify({
              secret: turnstileSecret,
              response: turnstileToken,
            }),
          },
        );
      } catch {
        return jsonResponse(
          "Verification is temporarily unavailable.",
          503,
        );
      }

      if (!verification.ok) {
        return jsonResponse(
          "Verification is temporarily unavailable.",
          503,
        );
      }

      const verificationResult = await verification.json();

      if (
        !verificationResult.success ||
        !ALLOWED_HOSTNAMES.has(verificationResult.hostname)
      ) {
        return jsonResponse("Verification failed. Please try again.", 400);
      }

      // Insert using the server-side client.
      const { data, error } = await ctx.supabaseAdmin
        .from("messages")
        .insert({
          title: title || null,
          body,
        })
        .select("id, title, body, created_at")
        .single();

      if (error) {
        console.error("Message insert failed:", error);
        return jsonResponse("Could not submit your message.", 500);
      }

      return Response.json({
        message: {
          id: data.id,
          title: data.title ?? "",
          body: data.body,
          createdAt: data.created_at,
        },
      });
    },
  ),
};