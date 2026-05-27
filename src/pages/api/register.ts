import type { NextApiRequest, NextApiResponse } from "next";

type Response = { ok: boolean; message?: string };

export default async function handler(req: NextApiRequest, res: NextApiResponse<Response>) {
  if (req.method !== "POST") return res.status(405).end();

  const { email } = req.body as { email?: string };
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ ok: false, message: "유효하지 않은 이메일입니다." });
  }

  const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
  if (!scriptUrl) {
    console.warn("[WIMB] GOOGLE_SCRIPT_URL not set. Email:", email);
    return res.status(200).json({ ok: true });
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source: "founding_creator_reservation" }),
      redirect: "follow",
      signal: controller.signal,
    });

    clearTimeout(timer);

    if (!response.ok) {
      const text = await response.text().catch(() => "");
      console.error("[WIMB] Script error:", response.status, text);
      throw new Error(`Script responded ${response.status}`);
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("[WIMB] Google Sheets registration failed:", err);
    return res.status(500).json({ ok: false, message: "이메일 등록 중 오류가 발생했습니다." });
  }
}
