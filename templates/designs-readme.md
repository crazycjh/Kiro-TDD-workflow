# 功能設計文件目錄

此目錄存放所有功能的設計文件，每個設計文件都是對應功能開發的規格書。

## 目錄說明

### 設計文件命名規範
- 使用 kebab-case 命名：`feature-name.md`
- 檔名應該清楚描述功能：`user-notification-system.md`
- 組件設計：`status-badge-component.md`
- Composable 設計：`use-notification-composable.md`

### 設計文件結構
每個設計文件都基於 `../design-template.md` 建立，包含：

1. **功能概述** - 功能目的、使用場景、預期效果
2. **技術設計** - 檔案結構、組件設計、狀態管理、API 設計
3. **類型定義** - TypeScript 介面、類型組織策略
4. **UI/UX 設計** - Shadcn 組件、CSS 變數、響應式設計
5. **國際化規劃** - 翻譯鍵值結構
6. **測試案例規劃** - Unit test 項目、Mock 資料
7. **開發準則檢查** - DRY、KISS、TypeScript 等檢查清單
8. **實作步驟** - 詳細的實作步驟

## 設計文件生命週期

### 1. 建立階段
```
使用者：「設計 [功能名稱]」
```
- AI 根據需求分析建立設計文件
- 文件位於 `.kiro/dev/designs/[feature-name].md`
- 必須遵循所有開發準則

### 2. 確認階段
- 使用者 review 設計文件
- 確認技術方案和實作步驟
- 設計確認後進入測試階段

### 3. 實作階段
- 設計文件作為實作的規格書
- 所有實作都必須嚴格遵循設計
- 不可偏離設計文件的規範

### 4. 完成階段
- 功能實作完成後，設計文件作為文檔保存
- 可供後續維護和擴展參考

## 設計文件範例

### 範例 1: Composable 設計
```
檔名: use-notification-composable.md
內容: 設計一個通知系統的 composable
包含: API 設計、類型定義、使用方式、測試案例
```

### 範例 2: UI 組件設計
```
檔名: status-badge-component.md
內容: 設計一個狀態標籤組件
包含: Props 設計、Shadcn 組件使用、CSS 變數、響應式設計
```

### 範例 3: 功能模組設計
```
檔名: server-monitoring-dashboard.md
內容: 設計伺服器監控儀表板功能
包含: 多個組件設計、狀態管理、API 整合、路由設計
```

## 設計原則

### 必須遵循的原則
- **DRY 原則** - 避免重複程式碼，識別可重用資源
- **KISS 原則** - 保持設計簡單直觀，避免過度複雜
- **TypeScript 嚴格模式** - 完整的類型定義
- **Shadcn Vue 優先** - 優先使用 Shadcn 組件
- **CSS 變數系統** - 使用主題變數，支援 dark/light 切換
- **國際化支援** - 所有文字使用 i18n
- **測試驅動** - 完整的測試案例規劃

### 設計品質檢查
每個設計文件都必須通過以下檢查：

**技術設計**
- [ ] 檔案結構清晰合理
- [ ] 組件職責單一（< 10 個 props）
- [ ] 函數長度合理（< 50 行）
- [ ] 巢狀深度合理（< 3 層）

**類型定義**
- [ ] 避免 `any` 類型
- [ ] 完整的 Props 介面
- [ ] 明確的返回類型
- [ ] 適當的類型組織

**UI/UX 設計**
- [ ] 優先使用 Shadcn Vue 組件
- [ ] 使用 CSS 變數（無硬編碼顏色）
- [ ] 響應式設計考量
- [ ] 可訪問性支援

**國際化**
- [ ] 翻譯鍵值結構清晰
- [ ] 英文和中文翻譯完整
- [ ] Placeholder 也使用 i18n

**測試規劃**
- [ ] 基本功能測試
- [ ] 邊界條件測試
- [ ] 錯誤處理測試
- [ ] Mock 資料結構

## 常見設計模式

### 1. Composable 設計模式
```typescript
// 標準 composable 結構
export function useFeature() {
  const state = ref(initialState);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const actions = {
    async fetchData() { /* ... */ },
    updateData(data: Data) { /* ... */ }
  };

  return {
    // 狀態
    state: readonly(state),
    loading: readonly(loading),
    error: readonly(error),
    
    // 動作
    ...actions
  };
}
```

### 2. 組件設計模式
```vue
<script setup lang="ts">
// Props 介面
interface Props {
  // 必填屬性
  data: Data;
  
  // 可選屬性
  variant?: 'default' | 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
}

// Emits 介面
interface Emits {
  (e: 'update', value: Data): void;
  (e: 'delete', id: string): void;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  size: 'md',
  disabled: false
});

const emit = defineEmits<Emits>();
</script>
```

### 3. Store 設計模式
```typescript
// Pinia store 結構
export const useFeatureStore = defineStore('feature', () => {
  // 狀態
  const items = ref<Item[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  // Getters (computed)
  const activeItems = computed(() => 
    items.value.filter(item => item.active)
  );

  // Actions
  async function fetchItems() {
    loading.value = true;
    try {
      const response = await api.getItems();
      items.value = response.data;
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  }

  return {
    // 狀態
    items: readonly(items),
    loading: readonly(loading),
    error: readonly(error),
    
    // Getters
    activeItems,
    
    // Actions
    fetchItems
  };
});
```

## 維護指南

### 更新設計文件
- 當功能需求變更時，先更新設計文件
- 確保設計文件與實際實作保持同步
- 重大變更需要重新 review 設計

### 設計文件歸檔
- 完成的功能設計文件保留作為文檔
- 可供新團隊成員學習參考
- 作為功能擴展的基礎

### 設計模式演進
- 定期檢視設計模式的有效性
- 提取常用的設計模式作為範本
- 持續改進設計品質和開發效率

## 相關文件

- `../tdd-workflow.md` - 完整 TDD 開發流程
- `../design-template.md` - 設計文件標準模板
- `../../steering/development.md` - 開發準則與最佳實踐