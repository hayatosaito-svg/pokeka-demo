# PokePrice — ポケカ買取価格比較プラットフォーム

## ファイル構成
```
pokeka-demo/
├── index.html      # メインHTML
├── style.css       # スタイルシート
├── app.js          # アプリロジック（TypeScriptデータ含む）
├── src/
│   └── data.ts     # TypeScript型定義 & データ（参考用）
└── vercel.json     # Vercelデプロイ設定
```

## Vercelへのデプロイ手順

### 方法A: GitHub経由（推奨）
1. このフォルダをGitHubリポジトリにプッシュ
2. https://vercel.com でサインイン
3. "New Project" → GitHubリポジトリを選択
4. そのままDeployをクリック（設定不要）

### 方法B: Vercel CLIで直接デプロイ
```bash
npm i -g vercel
cd pokeka-demo
vercel --prod
```

## 決済（Stripe）連携方法
1. https://stripe.com で Stripe アカウント作成
2. Stripe Dashboard → 商品を作成（月額9,800円）
3. Payment Link URLを取得
4. `app.js` 内の `window.location.href='#stripe-checkout'` を実際のURLに変更:
   ```js
   window.location.href = 'https://buy.stripe.com/YOUR_PAYMENT_LINK'
   ```

## 本番化の際に変更すること
- [ ] ダミーデータ → Octoparse等のスクレイピングデータに差し替え
- [ ] Stripe Payment Link URLを設定
- [ ] Google/SNOログインを実装（Firebase Auth等）
- [ ] 特定商取引法ページを追加
- [ ] プライバシーポリシー・利用規約ページを追加
