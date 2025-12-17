---
inclusion: manual
---

# Vue 3 + Vite 開發準則與最佳實踐

## 🚨 開發前必讀

### UI 組件開發流程
開發任何 UI 組件時，**必須**按照以下順序檢查：

1. **Element Plus** 或 **Ant Design Vue** - 檢查組件庫文檔
2. **專案現有組件** - 檢查 `src/components/` 目錄
3. **建立新組件** - 只有前兩者都無法滿足時才建立

---

## 核心開發原則

### DRY 原則 (Don't Repeat Yourself)
避免重複程式碼，提高可維護性

### KISS 原則 (Keep It Simple, Stupid)
保持程式碼簡單直觀，避免過度設計

## Vue 3 + Vite 特定規範

### 組合式 API 優先
- 優先使用組合式 API
- 邏輯分組使用 composables
- 響應式資料使用 `ref` 或 `reactive`

### Vite 目錄結構
- `src/components/` - Vue 組件
- `src/composables/` - 組合式函數
- `src/views/` - 路由頁面
- `src/stores/` - 狀態管理
- `src/utils/` - 工具函數

### TypeScript 支援
- 使用 `<script setup lang="ts">`
- 定義完整的 Props 介面
- 避免使用 `any` 類型

### 狀態管理 (Pinia)
- 使用 Pinia 進行狀態管理
- 使用組合式 API 風格

### 測試框架 (Vitest)
- 使用 Vitest 作為測試框架
- 使用 `@vue/test-utils` 測試 Vue 組件

## 開發檢查清單

### 新功能開發
- [ ] 遵循 DRY 原則
- [ ] 遵循 KISS 原則
- [ ] TypeScript 類型定義完整
- [ ] 組件使用組合式 API
- [ ] 響應式設計

### UI 組件開發
- [ ] 檢查組件庫是否有對應組件
- [ ] 檢查專案現有組件
- [ ] 組件 props 有完整類型定義