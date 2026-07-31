import type { Lang } from "./prompt";

export const copy: Record<Lang, {
  title: string;
  tagline: string;
  placeholder: string;
  generate: string;
  generating: string;
  copy: string;
  copied: string;
  resultTitle: string;
  error: string;
}> = {
  ja: {
    title: "WeekWrap",
    tagline: "今週やったことを雑にメモするだけ。週報の下書きはAIが整えます。",
    placeholder: "例）\n・APIの認証周りのバグ修正\n・レビュー3件\n・新機能の設計を少し進めた",
    generate: "週報を生成",
    generating: "生成中…",
    copy: "コピー",
    copied: "コピーしました",
    resultTitle: "生成結果",
    error: "生成に失敗しました。時間をおいて再度お試しください。",
  },
  en: {
    title: "WeekWrap",
    tagline: "Jot down what you did this week — AI drafts the status report.",
    placeholder: "e.g.\n- Fixed the auth bug in the API\n- Reviewed 3 PRs\n- Started designing the new feature",
    generate: "Generate report",
    generating: "Generating…",
    copy: "Copy",
    copied: "Copied",
    resultTitle: "Result",
    error: "Failed to generate. Please try again in a moment.",
  },
};
