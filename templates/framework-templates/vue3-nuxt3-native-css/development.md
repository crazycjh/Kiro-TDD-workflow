---
inclusion: manual
---

# Vue 3 + Nuxt 3 開發準則（原生 CSS 變數系統）

## 🚨 開發前必讀

### UI 組件開發流程
開發任何 UI 組件時，**必須**按照以下順序檢查：

1. **專案現有組件** - 檢查 `components/` 目錄
2. **Vant 組件庫** - 檢查移動端組件
3. **建立新組件** - 只有前兩者都無法滿足時才建立

---

## 核心開發原則

### DRY 原則 (Don't Repeat Yourself)
避免重複程式碼，提高可維護性：

**組件重用策略**
- 抽取共用邏輯到 `composables/` 
- 建立可重用的 UI 組件放在 `components/UI/`
- 使用 props 和 slots 提高組件靈活性

**樣式重用**
- **使用原生 CSS 和 CSS 變數系統** (`assets/styles/theme.css`)
- 統一使用 CSS 變數進行主題化設計
- 避免重複的樣式定義
- **禁止**在組件中硬編碼顏色值

### KISS 原則 (Keep It Simple, Stupid)
保持程式碼簡單直觀，避免過度設計

## Vue 3 + Nuxt 3 特定規範

### 組合式 API 優先
- 優先使用組合式 API
- 邏輯分組使用 composables
- 響應式資料使用 `ref` 或 `reactive`
- 計算屬性使用 `computed`

### Nuxt 3 目錄結構
- `components/` - Vue 組件，自動導入
- `composables/` - 組合式函數，自動導入
- `pages/` - 路由頁面，基於檔案系統
- `stores/` - Pinia 狀態管理
- `plugins/` - Nuxt 插件
- `middleware/` - 路由中間件

### TypeScript 嚴格模式
- 避免使用 `any` 類型，優先使用具體類型或 `unknown`
- 所有函數都要明確定義返回類型
- Props 介面必須完整定義，包含可選屬性標記

### 原生 CSS 變數系統

**專案使用自定義 CSS 變數系統實現主題切換：**

```css
/* assets/styles/theme.css */
:root {
  /* 基礎色彩變數 */
  --dark-bg: #121212;
  --dark-text: #e0e0e0;
  --dark-surface: #1e1e1e;
  --dark-border: #333333;
  --light-bg: #f5f7fa;
  --light-text: #333333;
  --light-surface: #ffffff;
  --light-border: #e5e7eb;
  
  /* 全域變數 - 預設暗色主題 */
  --bg-color: var(--dark-bg);
  --text-color: var(--dark-text);
  --surface-color: var(--dark-surface);
  --border-color: var(--dark-border);
  --input-bg: rgba(255, 255, 255, 0.05);
  --hover-bg: rgba(255, 255, 255, 0.05);
  
  /* 功能色彩 */
  --primary-color: #3b82f6;
  --primary-dark: #2563eb;
  --success-color: #10b981;
  --warning-color: #f59e0b;
  --danger-color: #ef4444;
}

[data-theme="light"] {
  /* 亮色主題覆寫 */
  --bg-color: var(--light-bg);
  --text-color: var(--light-text);
  --surface-color: var(--light-surface);
  --border-color: var(--light-border);
  --input-bg: #f8f9fa;
  --hover-bg: #f1f3f4;
}
```

**在組件中使用：**
```vue
<template>
  <div class="custom-card">
    <button class="submit-button">
      {{ t('common.submit') }}
    </button>
  </div>
</template>

<style scoped>
.custom-card {
  background: var(--surface-color);
  color: var(--text-color);
  border: 1px solid var(--border-color);
  border-radius: 0.5rem;
  padding: 1rem;
}

.submit-button {
  background: var(--primary-color);
  color: white;
  border: none;
  border-radius: 0.5rem;
  padding: 0.5rem 1rem;
  cursor: pointer;
  transition: all 0.2s;
}

.submit-button:hover:not(:disabled) {
  background: var(--primary-dark);
}
</style>
```

### UI 組件庫 (Vant)

**Vant 移動端組件使用：**
```vue
<template>
  <van-button type="primary" @click="handleSubmit">
    {{ t('common.submit') }}
  </van-button>
  
  <van-field
    v-model="value"
    :label="t('form.label')"
    :placeholder="t('form.placeholder')"
  />
</template>

<script setup lang="ts">
import { Button as VanButton, Field as VanField } from 'vant';
</script>
```

### 國際化 (Vue i18n)
- **禁止**在組件中直接寫入顯示文字
- 所有使用者可見的文字都必須使用 i18n
- 語言檔案位於 `locales/` 目錄

```vue
<template>
  <button>{{ t('common.submit') }}</button>
</template>

<script setup lang="ts">
import { useI18n } from '~/composables/useI18n';
const { t } = useI18n();
</script>
```

### 狀態管理 (Pinia)
- 使用 Pinia 進行狀態管理
- Store 檔案位於 `stores/` 目錄
- 使用組合式 API 風格

```typescript
export const useFeatureStore = defineStore('feature', () => {
  const items = ref<Item[]>([]);
  const loading = ref(false);
  
  async function fetchItems() {
    loading.value = true;
    // API 呼叫
    loading.value = false;
  }
  
  return { items, loading, fetchItems };
});
```

### 測試框架 (Vitest)
- 使用 Vitest 作為測試框架
- 使用 `@vue/test-utils` 測試 Vue 組件
- 測試檔案位置：
  - Composables: `composables/__tests__/[name].test.ts`
  - Components: `components/[Category]/__tests__/[Name].test.ts`
  - Stores: `stores/__tests__/[name].test.ts`

## 開發檢查清單

### 新功能開發
- [ ] 遵循 DRY 原則（避免重複程式碼）
- [ ] 遵循 KISS 原則（保持簡單直觀）
- [ ] 使用 CSS 變數（禁止硬編碼顏色）
- [ ] 所有文字使用 i18n（`t()` 函數）
- [ ] TypeScript 類型定義完整
- [ ] 組件使用組合式 API
- [ ] 響應式設計（Media Queries）
- [ ] 函數職責單一，長度 < 50 行
- [ ] 避免過深巢狀（< 3 層）

### UI 組件開發
- [ ] 優先檢查專案現有組件
- [ ] 檢查 Vant 組件庫
- [ ] 使用 CSS 變數確保主題一致性
- [ ] 支援 dark/light 主題切換
- [ ] 組件 props < 10 個
- [ ] 可訪問性（a11y）考量