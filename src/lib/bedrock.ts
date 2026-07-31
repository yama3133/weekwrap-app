import {
  BedrockRuntimeClient,
  ConverseCommand,
} from "@aws-sdk/client-bedrock-runtime";

const client = new BedrockRuntimeClient({
  region: process.env.BEDROCK_REGION ?? "us-east-1",
});

export const DEFAULT_MODEL_ID =
  process.env.BEDROCK_MODEL_ID ?? "us.anthropic.claude-sonnet-4-6";

export async function callClaude(
  system: string,
  user: string,
  opts: { maxTokens?: number; temperature?: number } = {},
): Promise<string> {
  const res = await client.send(
    new ConverseCommand({
      modelId: DEFAULT_MODEL_ID,
      system: [{ text: system }],
      messages: [{ role: "user", content: [{ text: user }] }],
      inferenceConfig: {
        maxTokens: opts.maxTokens ?? 2000,
        temperature: opts.temperature ?? 0.5,
      },
    }),
  );

  const parts = res.output?.message?.content ?? [];
  return parts
    .map((p) => ("text" in p ? p.text : ""))
    .join("")
    .trim();
}
