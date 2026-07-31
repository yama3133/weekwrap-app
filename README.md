# WeekWrap

その週やった作業を雑に箇条書きでメモするだけで、Slackやチャットにそのまま投稿できる週報ドラフトを生成するミニアプリ。

AWS Builder Center Weekend Challenge「[Turn One Annoying Task Into an App](https://builder.aws.com/)」向けに作成。

## 解決する「面倒なタスク」

毎週の週報作成。やったことを思い出しながら文章にまとめ直す手間を、Amazon Bedrock に肩代わりさせる。

## 構成

- フロント / API: Next.js 16 (App Router) + Tailwind、Vercel デプロイ
- モデル: Amazon Bedrock / Claude（Converse API、リージョン `us-east-1`）
- `src/lib/bedrock.ts` … Bedrock 呼び出し
- `src/lib/prompt.ts` … 週報整形プロンプト（日本語/英語）
- `POST /api/generate` … `{ notes, lang }` → `{ draft }`

日本語 / 英語の切り替えに対応。

## ローカル開発

```bash
npm install
# .env.local に AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY / BEDROCK_REGION / BEDROCK_MODEL_ID を設定
npm run dev   # http://localhost:3150
```

## デプロイ

Vercel に `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` / `BEDROCK_REGION` / `BEDROCK_MODEL_ID` を環境変数として設定し `vercel --prod`。
AWS 側は Bedrock `InvokeModel` のみを許可した専用 IAM ユーザー（`weekwrap-app-vercel`）を使用。
