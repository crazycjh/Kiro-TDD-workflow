---
inclusion: manual
---

# Vue 3 + Nuxt 3 開發準則與最佳實踐

## 🚨 開發前必讀

### UI 組件開發流程
開發任何 UI 組件時，**必須**按照以下順序檢查：

1. **Shadcn Vue** - 檢查 https://www.shadcn-vue.com/docs/components
2. **專案現有組件** - 檢查 `components/` 目錄
3. **建立新組件** - 只有前兩者都無法滿足時才建立

**記住：Shadcn Vue 提供了 30+ 個高品質組件，包括 Button, Input, Select, Dialog, Card, Table, Form 等常用組件。優先使用它們可以確保一致性和減少維護成本。**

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
保持程式碼簡單直觀，避免過度設計：

**簡單優於複雜**
- 優先選擇簡單直接的解決方案
- 避免不必要的抽象和過度工程化
- 一個函數只做一件事，做好一件事

**可讀性優先**
- 程式碼應該自我解釋，減少註解需求
- 使用清晰的變數和函數命名
- 避免過長的函數（建議不超過 50 行）
- 避免過深的巢狀結構（建議不超過 3 層）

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

### Shadcn Vue 組件使用規範

**安裝方式（唯一正確方式）：**
```bash
# ✅ 正確：使用官方 CLI 安裝
npx shadcn-vue@latest add button
npx shadcn-vue@latest add input
npx shadcn-vue@latest add dialog
```

**重要規則：**
- **禁止**手動建立 Shadcn 組件檔案
- **禁止**修改 Shadcn 組件核心邏輯
- **必須**每次只安裝一個組件（CLI 限制）

### 樣式系統

**使用 Shadcn Vue + Tailwind CSS：**

**1. 使用 Shadcn 預設的語義化 classes：**
```vue
<template>
  <div class="bg-background text-foreground border border-border rounded-lg p-4">
    <Button variant="default">{{ t('common.submit') }}</Button>
  </div>
</template>
```

**2. 客製化顏色 - 在 `tailwind.config.js` 中擴展：**
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        // 使用 CSS 變數，這樣可以直接用 bg-brand, text-brand 等
        brand: 'hsl(var(--brand))',
        'brand-foreground': 'hsl(var(--brand-foreground))',
        
        // 或者直接定義顏色
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          900: '#1e3a8a',
        }
      }
    }
  }
}
```

**3. 在 CSS 中定義對應的變數：**
```css
:root {
  --brand: 221.2 83.2% 53.3%;
  --brand-foreground: 210 40% 98%;
}

.dark {
  --brand: 217.2 91.2% 59.8%;
  --brand-foreground: 222.2 84% 4.9%;
}
```

**4. 然後就可以直接使用 Tailwind classes：**
```vue
<template>
  <div class="bg-brand text-brand-foreground">
    <div class="bg-primary-500 hover:bg-primary-600">
      Custom Brand Colors
    </div>
  </div>
</template>
```

**避免直接寫 CSS：**
```vue
<!-- ❌ 避免這樣做 -->
<style scoped>
.custom-style {
  background-color: hsl(var(--background));
}
</style>

<!-- ✅ 改用 Tailwind classes -->
<div class="bg-background">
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
- [ ] 優先檢查 Shadcn Vue 組件
- [ ] 檢查專案現有組件
- [ ] 使用 CSS 變數確保主題一致性
- [ ] 支援 dark/light 主題切換
- [ ] 組件 props < 10 個
- [ ] 可訪問性（a11y）考量