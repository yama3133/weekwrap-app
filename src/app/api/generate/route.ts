import { NextResponse } from "next/server";
import { z } from "zod";
import { callClaude } from "@/lib/bedrock";
import { systemPromptFor } from "@/lib/prompt";

const requestSchema = z.object({
  notes: z.string().min(1).max(4000),
  lang: z.enum(["ja", "en"]),
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid request" }, { status: 400 });
  }

  const { notes, lang } = parsed.data;

  try {
    const draft = await callClaude(systemPromptFor(lang), notes);
    return NextResponse.json({ draft });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "failed to generate report" },
      { status: 500 },
    );
  }
}
