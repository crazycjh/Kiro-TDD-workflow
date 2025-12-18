# 開發工作流程文件

此目錄包含 TDD (Test-Driven Development) 開發流程的相關文件和工具。

## 目錄結構

```
.kiro/dev/
├── README.md                    # 本文件
├── tdd-workflow.md              # TDD 完整工作流程
├── design-template.md           # 設計文件模板
└── designs/                     # 功能設計文件目錄
    ├── README.md
    └── [feature-name].md        # 各功能的設計文件
```

## 快速開始

### TDD 開發流程

所有新功能開發都遵循以下四個階段：

#### 階段 0: 設計規劃 📝
```
使用者：「設計 [功能名稱]」
```
- 產生功能設計文件
- 遵循 `development.md` 的所有規範
- 設計文件作為後續開發的規格書

#### 階段 1: 撰寫測試 🧪
```
使用者：「撰寫測試」
```
- 根據設計文件撰寫 unit test
- 測試應該失敗（功能未實作）
- 使用 Vitest 測試框架

#### 階段 2: 實作功能 ⚙️
```
使用者：「實作功能」
```
- 根據設計文件實作功能
- 讓測試通過
- 遵循所有開發準則

#### 階段 3: 執行測試 ✅
```
使用者：「執行測試」
```
- 執行測試確認通過
- 必要時重構優化
- 功能開發完成

## 核心文件說明

### tdd-workflow.md
完整的 TDD 工作流程說明文件，包含：
- 四個階段的詳細說明
- 每個階段的執行方式和完成條件
- 開發檢查清單
- 使用範例
- 快速指令參考

### design-template.md
功能設計文件的標準模板，包含：
- 功能概述
- 技術設計
- 類型定義
- UI/UX 設計
- 國際化規劃
- 測試案例規劃
- 開發準則檢查
- 實作步驟

### designs/
存放所有功能的設計文件：
- 每個功能一個設計文件
- 使用 kebab-case 命名
- 基於 design-template.md 建立

## 開發準則

所有設計和實作都必須遵循 `.kiro/steering/development.md` 的規範：

### 核心原則
- **DRY 原則** - 避免重複程式碼
- **KISS 原則** - 保持簡單直觀

### 技術規範
- TypeScript 嚴格模式
- Vue 3 組合式 API
- 原生 CSS + CSS 變數
- Shadcn Vue 組件優先
- 完整的國際化支援

### 程式碼品質
- 函數長度 < 50 行
- 巢狀深度 < 3 層
- 組件 props < 10 個
- 職責單一，易於測試

## 測試框架

### Vitest
專案使用 Vitest 作為測試框架：

```bash
# 執行所有測試
npm run test

# 執行特定測試
npx vitest run [test-file-path]

# 執行測試並顯示覆蓋率
npx vitest run --coverage
```

### 測試檔案位置
- Composables: `composables/__tests__/[name].test.ts`
- Stores: `stores/__tests__/[name].test.ts`
- Components: `components/[Category]/__tests__/[Name].test.ts`
- Utils: `utils/__tests__/[name].test.ts`

## 使用範例

### 範例 1: 開發新的 Composable

```
# 階段 0: 設計
使用者：「設計一個 useNotification composable」
→ 建立 designs/use-notification.md

# 階段 1: 測試
使用者：「撰寫測試」
→ 建立 composables/__tests__/useNotification.test.ts

# 階段 2: 實作
使用者：「實作功能」
→ 建立 composables/useNotification.ts

# 階段 3: 驗證
使用者：「執行測試」
→ 執行測試並確認通過
```

### 範例 2: 開發新的 UI 組件

```
# 階段 0: 設計
使用者：「設計一個 StatusBadge 組件」
→ 建立 designs/status-badge-component.md

# 階段 1: 測試
使用者：「撰寫測試」
→ 建立 components/UI/__tests__/StatusBadge.test.ts

# 階段 2: 實作
使用者：「實作功能」
→ 安裝 Shadcn Badge 組件
→ 建立 components/UI/StatusBadge.vue

# 階段 3: 驗證
使用者：「執行測試」
→ 執行測試並確認通過
```

## 重要提醒

### 必須遵守
- ✅ 按照順序執行四個階段
- ✅ 設計文件必須完整且符合規範
- ✅ 每個階段都需要使用者明確指示
- ✅ 所有程式碼遵循 development.md

### 禁止事項
- ❌ 跳過設計階段直接寫測試
- ❌ 在測試前就開始實作
- ❌ AI 自動進入下一階段
- ❌ 違反開發準則

### 優勢
- 📝 設計文件作為規格書和文檔
- 🧪 測試先行確保程式碼品質
- ⚙️ 實作有明確目標和依據
- ✅ 測試驗證確保功能正確

## 快速指令

```bash
# 階段 0
「設計 [功能名稱]」
「開始設計階段」

# 階段 1
「撰寫測試」
「開始階段 1」

# 階段 2
「實作功能」
「開始階段 2」

# 階段 3
「執行測試」
「開始階段 3」

# 其他
「調整設計」
「重構程式碼」
「查看設計文件」
```

## 相關文件

- `.kiro/steering/development.md` - 開發準則與最佳實踐
- `.kiro/steering/structure.md` - 專案結構與組織
- `.kiro/steering/tech.md` - 技術棧與開發環境
- `.kiro/steering/product.md` - 產品概述

## 支援

如有任何問題或建議，請參考：
1. `tdd-workflow.md` - 完整流程說明
2. `design-template.md` - 設計文件模板
3. `development.md` - 開發準則