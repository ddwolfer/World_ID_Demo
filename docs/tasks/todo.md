# Current Tasks

## 🎯 當前目標
- [ ] 完成 World ID 登入 Demo 的 MVP 實作

## 📝 待辦清單

### Phase 1: 專案初始化
- [ ] 建立 Next.js 專案（含 TypeScript + Tailwind）
- [ ] 安裝 @worldcoin/idkit SDK

### Phase 2: 環境設定
- [ ] 建立 `.env.local` 環境變數檔
- [ ] 建立 `.env.example` 範本檔

### Phase 3: 核心功能實作
- [ ] 建立 `WorldIDWidget.tsx` 前端元件 @`src/components/`
- [ ] 建立 `/api/verify` 後端驗證 API @`src/app/api/verify/route.ts`
- [ ] 建立主頁面整合 @`src/app/page.tsx`

### Phase 4: 測試驗證
- [ ] 啟動開發伺服器測試
- [ ] 使用 World ID Simulator 完成驗證流程測試
- [ ] 確認 nullifier_hash 正確取得

## ✅ 已完成
- [x] 初始化專案結構（docs 文件框架）
- [x] 註冊 Worldcoin Developer Portal
- [x] 建立 App（Card Game）
- [x] 建立 Incognito Action（verify-login）
- [x] 取得 App ID：`app_f81f0dcea448c3ac5cb3d3163b754314`
