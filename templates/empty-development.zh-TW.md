# 開發準則

> ⚠️ **重要：這是空白模板，需要你填入具體內容**
> 
> 這個文件是 AI 助手的重要參考依據，請務必填入你的專案具體規範。
> 空白的章節會導致 AI 無法提供準確的開發建議。
> 
> 🎯 **最低要求：** 請至少填入「技術棧」和「專案結構」章節
> 📖 **參考範例：** 查看 `templates/framework-templates/` 中的完整範例

---

請根據你的專案需求自定義以下內容：

## 技術棧

> 🔥 **必填項目** - AI 需要知道你的技術棧才能提供正確建議

- **前端框架：** <!-- 例如：Vue 3, React, Angular -->
- **狀態管理：** <!-- 例如：Pinia, Vuex, Redux, Zustand -->
- **UI 組件庫：** <!-- 例如：Vant, Ant Design, Material UI, Shadcn -->
- **測試框架：** <!-- 例如：Vitest, Jest, Cypress -->
- **樣式方案：** <!-- 例如：CSS 變數, Tailwind CSS, Styled Components -->

## 開發規範

### 程式碼風格
- 使用 TypeScript 嚴格模式
- 遵循 ESLint 規則
- 統一的程式碼格式化

### 組件開發
- 組件命名規範：<!-- 例如：PascalCase.vue -->
- Props 定義規範：<!-- 例如：使用 TypeScript 介面定義 -->
- 事件處理規範：<!-- 例如：使用 emit 定義事件 -->

### 測試規範
- 測試檔案位置：<!-- 例如：__tests__ 目錄或 .test.ts 後綴 -->
- 測試覆蓋率要求：<!-- 例如：80% 以上 -->
- 測試命名規範：<!-- 例如：describe + it 結構 -->

## 專案結構

### 目錄組織

> 🔥 **必填項目** - 請填入你的實際專案結構

```
<!-- 請填入你的實際目錄結構，例如：
src/
├── components/     # 組件目錄
├── composables/    # 組合式函數
├── pages/          # 頁面檔案
├── stores/         # 狀態管理
└── utils/          # 工具函數

或者 Nuxt 3 結構：
├── components/     # Vue 組件
├── composables/    # 組合式函數
├── pages/          # 路由頁面
├── stores/         # Pinia 狀態管理
├── assets/         # 靜態資源
└── public/         # 公開檔案
-->
```

### 檔案命名
- 組件：`PascalCase.vue`
- 頁面：`kebab-case.vue`
- 工具函數：`camelCase.ts`
- 常數：`UPPER_SNAKE_CASE.ts`

## 最佳實踐

### DRY 原則 (Don't Repeat Yourself)
- 抽取共用邏輯到 composables
- 建立可重用的組件
- 統一的 API 呼叫方式

### KISS 原則 (Keep It Simple, Stupid)
- 優先選擇簡單直接的解決方案
- 避免過度抽象和複雜設計
- 組件職責單一，易於理解

### TypeScript 使用
- 避免使用 `any` 類型
- 完整的介面定義
- 明確的函數返回類型

## 開發工作流程

### TDD 四階段流程
1. **設計階段** - 需求分析與方案設計
2. **測試階段** - 撰寫測試案例
3. **實作階段** - 實作功能讓測試通過
4. **重構階段** - 優化程式碼品質

### Git 提交規範
- feat: 新功能
- fix: 修復問題
- docs: 文檔更新
- style: 程式碼格式調整
- refactor: 重構
- test: 測試相關

---

## ✅ 完成檢查清單

在開始使用 TDD 工作流程前，請確認已完成：

- [ ] **技術棧** - 填入所有使用的框架和工具
- [ ] **專案結構** - 更新為你的實際目錄結構
- [ ] **組件命名規範** - 定義清楚的命名規則
- [ ] **測試規範** - 指定測試檔案位置和命名
- [ ] **檔案命名** - 確認各類型檔案的命名規範

💡 **提示：** 
- 參考 `tdd-workflow-package/templates/framework-templates/` 中的完整範例
- 使用 `.kiro/dev/ai-initialization-guide.md` 與 AI 確認設定
- 可以先填入基本項目，其他內容逐步完善
- 定期檢視和更新這些準則

🚀 **完成後：** 在 AI 助手中輸入「設計 [功能名稱]」開始你的第一個 TDD 開發！