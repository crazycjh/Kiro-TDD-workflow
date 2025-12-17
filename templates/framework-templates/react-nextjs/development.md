---
inclusion: manual
---

# React + Next.js 開發準則與最佳實踐

## 🚨 開發前必讀

### UI 組件開發流程
開發任何 UI 組件時，**必須**按照以下順序檢查：

1. **Shadcn/ui** - 檢查 https://ui.shadcn.com/docs/components
2. **專案現有組件** - 檢查 `components/` 目錄
3. **建立新組件** - 只有前兩者都無法滿足時才建立

---

## 核心開發原則

### DRY 原則 (Don't Repeat Yourself)
避免重複程式碼，提高可維護性：

**組件重用策略**
- 抽取共用邏輯到 `hooks/` 或 `lib/`
- 建立可重用的 UI 組件放在 `components/ui/`
- 使用 props 和 composition 提高組件靈活性

### KISS 原則 (Keep It Simple, Stupid)
保持程式碼簡單直觀，避免過度設計：

**簡單優於複雜**
- 優先選擇簡單直接的解決方案
- 避免不必要的抽象和過度工程化
- 一個函數只做一件事，做好一件事

## React + Next.js 特定規範

### React Hooks 優先
- 優先使用函數組件和 Hooks
- 自定義 Hooks 放在 `hooks/` 目錄
- 使用 `useState`, `useEffect`, `useMemo`, `useCallback` 等

### Next.js 目錄結構
- `app/` - App Router (Next.js 13+)
- `components/` - React 組件
- `hooks/` - 自定義 Hooks
- `lib/` - 工具函數和配置
- `public/` - 靜態資源

### TypeScript 嚴格模式
- 避免使用 `any` 類型
- 所有組件都要定義 Props 介面
- 使用泛型提高類型安全性

### Shadcn/ui 組件使用規範

**安裝方式：**
```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add input
npx shadcn-ui@latest add dialog
```

### 樣式系統

**使用 Shadcn/ui + Tailwind CSS：**

**1. 使用 Shadcn 預設的語義化 classes：**
```tsx
export function CustomComponent() {
  return (
    <div className="bg-background text-foreground border border-border rounded-lg p-4">
      <Button variant="default">Submit</Button>
    </div>
  );
}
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
/* globals.css */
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
```tsx
export function BrandComponent() {
  return (
    <div className="bg-brand text-brand-foreground">
      <div className="bg-primary-500 hover:bg-primary-600">
        Custom Brand Colors
      </div>
    </div>
  );
}
```

**避免直接寫 inline styles：**
```tsx
// ❌ 避免這樣做
const customStyles = {
  backgroundColor: 'hsl(var(--background))'
};

// ✅ 改用 Tailwind classes
<div className="bg-background">
```

### 狀態管理
- 簡單狀態使用 React Context + useReducer
- 複雜狀態考慮 Zustand 或 Redux Toolkit
- 伺服器狀態使用 TanStack Query

### 測試框架 (Jest + Testing Library)
- 使用 Jest 和 React Testing Library
- 測試檔案位置：
  - Components: `components/__tests__/[Name].test.tsx`
  - Hooks: `hooks/__tests__/[name].test.ts`
  - Utils: `lib/__tests__/[name].test.ts`

## 開發檢查清單

### 新功能開發
- [ ] 遵循 DRY 原則（避免重複程式碼）
- [ ] 遵循 KISS 原則（保持簡單直觀）
- [ ] 使用 Tailwind CSS classes
- [ ] TypeScript 類型定義完整
- [ ] 組件使用函數組件和 Hooks
- [ ] 響應式設計
- [ ] 函數職責單一，長度 < 50 行

### UI 組件開發
- [ ] 優先檢查 Shadcn/ui 組件
- [ ] 檢查專案現有組件
- [ ] 支援 dark/light 主題
- [ ] 組件 props 有完整 TypeScript 類型
- [ ] 可訪問性（a11y）考量