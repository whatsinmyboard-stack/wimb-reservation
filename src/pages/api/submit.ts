import type { NextApiRequest, NextApiResponse } from "next";
import { supabase, TABLE_NAME } from "@/lib/supabase";

export type SubmissionType = "free_waitlist" | "founding_creator";

export interface SubmissionPayload {
  email: string;
  name?: string;
  type: SubmissionType;
}

export interface SubmitResponse {
  ok: boolean;
  message?: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<SubmitResponse>
) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, message: "Method not allowed" });
  }

  const { email, name, type } = req.body as SubmissionPayload;

  if (!email || !type) {
    return res.status(400).json({ ok: false, message: "Email and type are required." });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ ok: false, message: "Invalid email address." });
  }

  // ─────────────────────────────────────────────────────────────
  // Storage: Supabase
  // If Supabase is not configured, the submission is logged to the
  // server console. Replace this block to connect a different
  // backend (Google Sheets, Airtable, Formspree, etc.).
  // ─────────────────────────────────────────────────────────────
  if (supabase) {
    const { error } = await supabase.from(TABLE_NAME).insert([
      {
        email: email.trim().toLowerCase(),
        name: name?.trim() || null,
        type,
        payment_status: "pending",
        source: "wimb_landing_page",
      },
    ]);

    if (error) {
      // Duplicate email: treat as success to avoid leaking which emails exist
      if (error.code === "23505") {
        return res.status(200).json({ ok: true });
      }
      console.error("[WIMB] Supabase insert error:", error);
      return res.status(500).json({ ok: false, message: "Something went wrong. Please try again." });
    }
  } else {
    // ── Fallback: no backend configured ──────────────────────
    // Submission is only logged here until you connect a backend.
    // TODO: replace with your preferred form backend.
    console.log("[WIMB] New submission (no backend configured):", {
      email: email.trim().toLowerCase(),
      name: name?.trim() || null,
      type,
    });
  }

  return res.status(200).json({ ok: true });
}
