# Project Roadmap

> **目的**：定義專案的長期目標與階段性開發規劃，與 `todo.md` (短期任務) 區隔。

## 🎯 策略目標
- [x] **階段一 (MVP)**：World ID 登入 Demo，驗證整合流程可行性。
- [ ] **階段二 (整合)**：將驗證邏輯移植到 21 點遊戲專案。
- [ ] **階段三 (優化)**：完善用戶體驗與錯誤處理。

---

## 🚀 開發里程碑

### 🟦 Phase 1: World ID Demo (當前重心)
- [x] 註冊 Worldcoin Developer Portal
- [x] 建立 App 與 Action
- [ ] 建立 Next.js Demo 專案
- [ ] 實作前端 IDKit Widget
- [ ] 實作後端驗證 API
- [ ] 完成端對端測試

### 🟩 Phase 2: 移植到 21 點遊戲
- [ ] Node.js 後端整合
  - [ ] 複製驗證邏輯到 Express/Fastify
  - [ ] 建立用戶資料庫 Schema（儲存 nullifier_hash）
  - [ ] 實作登入 Session/JWT
- [ ] Flutter 前端整合
  - [ ] WebView 方案：嵌入 IDKit 頁面
  - [ ] 或 Deep Link 方案：呼叫 World App
  - [ ] 處理驗證回調

### ⬜ Phase 3: 進階功能 (冰盒區)
- [ ] Orb 驗證等級支援（目前使用 Device）
- [ ] 多個 Action 支援（例如：登入、遊戲結算驗證）
- [ ] 用戶等級系統（基於驗證等級給予不同權限）
- [ ] 錯誤重試機制與 UX 優化

---

## 💡 決策紀錄 (Strategic Decisions)

### 2025-01-23: 選擇 Device 驗證等級
- **決策**：MVP 階段使用 `VerificationLevel.Device` 而非 `Orb`
- **原因**：
  1. Device 驗證門檻較低，用戶只需安裝 World App 即可
  2. Orb 驗證需要實體掃描，測試階段不方便
  3. 未來可輕鬆升級到 Orb 等級

### 2025-01-23: 選擇 Unique 驗證次數
- **決策**：設定 Max Verifications 為 `Unique`
- **原因**：
  1. 符合「一人一帳號」的核心需求
  2. 防止同一用戶建立多個遊戲帳號
  3. 適合登入場景（每人只能註冊一次）

### 2025-01-23: 選擇 Next.js 作為 Demo 框架
- **決策**：使用 Next.js 而非純 Node.js
- **原因**：
  1. IDKit 官方範例以 React 為主
  2. App Router 內建 API Routes，前後端一體
  3. 驗證完成後邏輯可輕鬆抽取移植
