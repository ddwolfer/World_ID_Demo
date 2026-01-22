# World ID Demo

使用 World ID 驗證真人身份的 Next.js 範例應用程式。

## 功能特色

- 整合 World ID SDK (@worldcoin/idkit)
- 支援 Orb 等級驗證（生物特徵驗證）
- 後端 API 驗證證明
- 響應式 UI 設計
- 深色模式支援

## 快速開始

### 1. 安裝依賴

```bash
cd worldid-app
npm install
```

### 2. 設定環境變數

複製範例檔案並填入你的 World ID 設定：

```bash
cp .env.example .env.local
```

編輯 `.env.local`：

```env
# 你的 App ID（從 World ID Developer Portal 取得）
NEXT_PUBLIC_WLD_APP_ID=app_staging_xxx

# 你的 Action 名稱
NEXT_PUBLIC_WLD_ACTION=verify-human

# API Key（用於後端驗證）
WLD_API_KEY=ak_xxx
```

### 3. 取得 World ID 憑證

1. 前往 [World ID Developer Portal](https://developer.worldcoin.org/)
2. 建立新應用程式或選擇現有應用程式
3. 複製 App ID（格式：`app_xxx` 或 `app_staging_xxx`）
4. 在「Actions」中建立一個 action，名稱對應 `NEXT_PUBLIC_WLD_ACTION`
5. 取得 API Key（格式：`ak_xxx`）

### 4. 啟動開發伺服器

```bash
npm run dev
```

開啟 [http://localhost:3000](http://localhost:3000) 查看結果。

## 專案結構

```
worldid-app/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── verify/
│   │   │       └── route.ts    # 後端驗證 API
│   │   ├── layout.tsx
│   │   └── page.tsx            # 主頁面
│   └── components/
│       └── WorldIDWidget.tsx   # World ID 驗證元件
├── .env.example                # 環境變數範例
├── .env.local                  # 本地環境變數（不要提交）
└── package.json
```

## 驗證流程

1. 使用者點擊「使用 World ID 驗證」按鈕
2. IDKit 顯示 QR Code
3. 使用者使用 World App 掃描 QR Code
4. World App 生成零知識證明
5. 前端將證明發送至 `/api/verify`
6. 後端向 World ID API 驗證證明
7. 驗證成功後顯示結果

## 開發與測試

### 使用 Staging 環境

開發時建議使用 staging App ID（格式：`app_staging_xxx`），可以使用 World App 的 Simulator 功能進行測試。

### 驗證等級

本範例使用 `VerificationLevel.Orb`（Orb 驗證），這是最高等級的驗證，確保使用者已通過虹膜掃描。

如需降低驗證等級，可修改 `WorldIDWidget.tsx` 中的 `verification_level`：

```typescript
verification_level={VerificationLevel.Device}  // 裝置驗證（較低等級）
```

## 部署

### Vercel 部署

1. 將專案推送至 GitHub
2. 在 Vercel 中導入專案
3. 設定環境變數
4. 部署

記得在 World ID Developer Portal 中：
- 將部署的網域加入允許清單
- 切換至 Production App ID

## 相關資源

- [World ID 官方文件](https://docs.worldcoin.org/)
- [IDKit SDK](https://www.npmjs.com/package/@worldcoin/idkit)
- [World ID Developer Portal](https://developer.worldcoin.org/)
- [Next.js 文件](https://nextjs.org/docs)

## 授權

MIT
