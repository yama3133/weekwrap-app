"use client";

import { useState } from "react";
import { copy } from "@/lib/i18n";
import type { Lang } from "@/lib/prompt";

export default function Home() {
  const [lang, setLang] = useState<Lang>("ja");
  const [notes, setNotes] = useState("");
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);

  const t = copy[lang];

  async function handleGenerate() {
    if (!notes.trim() || loading) return;
    setLoading(true);
    setError(false);
    setCopied(false);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes, lang }),
      });
      if (!res.ok) throw new Error("request failed");
      const data = await res.json();
      setDraft(data.draft);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(draft);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <main className="flex-1 flex flex-col items-center px-4 py-12 sm:py-20 gap-8 max-w-2xl mx-auto w-full">
      <div className="w-full flex justify-end">
        <div className="inline-flex rounded-full border border-black/10 dark:border-white/15 p-1 text-sm">
          <button
            onClick={() => setLang("ja")}
            className={`px-3 py-1 rounded-full transition-colors ${lang === "ja" ? "bg-foreground text-background" : ""}`}
          >
            日本語
          </button>
          <button
            onClick={() => setLang("en")}
            className={`px-3 py-1 rounded-full transition-colors ${lang === "en" ? "bg-foreground text-background" : ""}`}
          >
            EN
          </button>
        </div>
      </div>

      <div className="text-center flex flex-col gap-2">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">{t.title}</h1>
        <p className="text-sm sm:text-base opacity-70">{t.tagline}</p>
      </div>

      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder={t.placeholder}
        rows={8}
        className="w-full rounded-xl border border-black/10 dark:border-white/15 bg-transparent p-4 text-sm sm:text-base resize-y focus:outline-none focus:ring-2 focus:ring-foreground/30"
      />

      <button
        onClick={handleGenerate}
        disabled={!notes.trim() || loading}
        className="w-full sm:w-auto px-6 py-3 rounded-full bg-foreground text-background font-medium disabled:opacity-40 transition-opacity"
      >
        {loading ? t.generating : t.generate}
      </button>

      {error && <p className="text-sm text-red-500">{t.error}</p>}

      {draft && (
        <div className="w-full flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium opacity-70">{t.resultTitle}</h2>
            <button
              onClick={handleCopy}
              className="text-sm px-3 py-1 rounded-full border border-black/10 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              {copied ? t.copied : t.copy}
            </button>
          </div>
          <pre className="w-full whitespace-pre-wrap rounded-xl border border-black/10 dark:border-white/15 p-4 text-sm sm:text-base font-sans">
            {draft}
          </pre>
        </div>
      )}
    </main>
  );
}
