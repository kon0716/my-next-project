## Portfolio Site (Next.js + TypeScript + microCMS)

課題要件に合わせて、以下のページを実装しています。

- `TOP` エントリーページ: `/`
- `プロフィール` ページ: `/profile`
- `記事・ブログ一覧` ページ: `/blog`
- `記事・ブログ詳細` ページ: `/blog/[slug]`

共通ヘッダー・フッター・ナビゲーションを `app/layout.tsx` で提供しています。

## Development

開発サーバーを起動:

```bash
npm run dev
```

`http://localhost:3001` を開いて確認します。

## microCMS Setup

`.env.local` を作成し、以下を設定してください。

```bash
MICROCMS_SERVICE_DOMAIN=your-service-domain
MICROCMS_API_KEY=your-api-key
```

`blogs` エンドポイントから記事を取得します。
未設定時はサンプル記事が表示されるため、画面開発はそのまま進められます。

## Build

```bash
npm run build
npm run start
```

本番起動も `3001` ポートに固定されています。

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
