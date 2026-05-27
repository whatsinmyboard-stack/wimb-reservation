import type { NextApiRequest, NextApiResponse } from "next";
import { createClient } from "@supabase/supabase-js";

type Response = { ok: boolean; message?: string };

export default async function handler(req: NextApiRequest, res: NextApiResponse<Response>) {
  if (req.method !== "POST") return res.status(405).end();

  const { email } = req.body as { email?: string };
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ ok: false, message: "유효하지 않은 이메일입니다." });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.warn("[WIMB] Supabase 환경변수 미설정. Email:", email);
    return res.status(200).json({ ok: true });
  }

  const supabase = createClient(supabaseUrl, supabaseKey);

  const { error } = await supabase
    .from("waitlist")
    .insert({ email, source: "founding_creator_reservation" });

  if (error) {
    // 중복 이메일은 에러 아님 (이미 등록된 것)
    if (error.code === "23505") {
      return res.status(200).json({ ok: true });
    }
    console.error("[WIMB] Supabase insert error:", error.message);
    return res.status(500).json({ ok: false, message: "이메일 등록 중 오류가 발생했습니다." });
  }

  return res.status(200).json({ ok: true });
}
