# Project Specification: World ID 登入 Demo

## 1. 專案概述
- **目標**：建立一個最小可行的 World ID 登入 demo，驗證整合流程後可移植到 Flutter + Node.js 21 點遊戲專案。
- **核心價值**：使用 World ID 實現「一人一帳號」的人類驗證機制，防止機器人與多帳號濫用。
- **目標用戶**：需要整合 World ID 身份驗證的開發者（本專案為 PoC 驗證用）。

## 2. 核心功能 (MVP)
- [ ] World ID 前端驗證元件（IDKit Widget）
- [ ] 後端 API 驗證 proof（與 Worldcoin API 通訊）
- [ ] 驗證成功/失敗狀態顯示
- [ ] 取得並顯示 nullifier_hash（可作為唯一用戶識別）

## 3. 非功能性需求
- **技術棧**：
  - 前端框架：Next.js 14+ (App Router)
  - 樣式：Tailwind CSS
  - World ID SDK：@worldcoin/idkit
  - 語言：TypeScript
- **環境**：使用 Worldcoin Staging 環境進行測試

## 4. 配置資訊
| 項目 | 值 |
|------|-----|
| **App ID** | `app_f81f0dcea448c3ac5cb3d3163b754314` |
| **App Name** | Card Game |
| **Action Identifier** | `verify-login` |
| **Max Verifications** | Unique（每用戶一次）|
| **Verification Level** | Device（設備驗證，較低門檻）|

## 5. 業務邏輯與規則
- **唯一性驗證**：每個 World ID 用戶只能驗證一次（Unique 設定）
- **驗證流程**：
  1. 用戶點擊「Verify with World ID」按鈕
  2. IDKit 彈出驗證介面（QR Code 或 Deep Link）
  3. 用戶使用 World App 掃描完成驗證
  4. 前端收到 proof，送往後端 API
  5. 後端呼叫 Worldcoin API 驗證 proof 真實性
  6. 回傳結果，前端顯示成功/失敗
- **nullifier_hash**：驗證成功後取得的唯一識別碼，可用於：
  - 標記用戶已完成驗證
  - 作為用戶系統的外部 ID
  - 防止同一人重複註冊

## 6. 後續移植計畫
完成此 Demo 後，預計將驗證邏輯移植至：
- **Node.js 後端**：整合到 21 點遊戲的 Express/Fastify 伺服器
- **Flutter 前端**：透過 WebView 或 Deep Link 整合 World App
