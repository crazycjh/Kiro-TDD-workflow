# AI 初始化指南

這份文件是為了幫助你與 AI 助手確認專案中缺少哪些 TDD 工作流程文件。

## 使用方式

將這份文件內容複製給你的 AI 助手，讓 AI 幫你檢查專案狀態並建議需要建立的文件。

---

## 給 AI 助手的指示

你好！我剛剛使用 `npx kiro-tdd-workflow init` 初始化了 TDD 工作流程。請幫我檢查以下事項：

### 1. 檢查目錄結構

請確認我的專案中是否存在以下目錄和文件：

```
.kiro/
├── dev/
│   ├── README.md              # 工作流程說明
│   ├── tdd-workflow.md        # 完整流程文件
│   ├── design-template.md     # 設計文件模板
│   └── designs/               # 功能設計文件目錄
│       └── README.md
└── steering/
    └── development.md         # 開發準則（可能需要設定）
```

### 2. 檢查開發準則文件

請檢查 `.kiro/steering/development.md` 是否存在：

- **如果不存在**：請建議我執行 `npx kiro-tdd-workflow setup` 來選擇適合的框架模板
- **如果存在但內容不符合我的專案**：請建議我重新執行 setup 或手動調整

### 3. 確認專案類型

我的專案使用的技術棧是：
- [ ] Vue 3 + Nuxt 3 (Shadcn Vue)
- [ ] Vue 3 + Nuxt 3 (原生 CSS 變數)  
- [ ] React + Next.js (Shadcn/ui)
- [ ] Vue 3 + Vite
- [ ] 通用 TypeScript 專案
- [ ] 其他：_____________

**如果我選擇了「跳過，建立空白 development.md」：**
請幫我檢查空白模板是否適合，並建議我需要填入哪些具體內容。

請根據我的技術棧建議適合的開發準則模板。

### 4. 檢查缺少的文件

請幫我確認是否需要建立以下文件：

#### 專案配置文件
- [ ] `vitest.config.ts` - Vitest 測試配置
- [ ] `components.json` - Shadcn 組件配置（如果使用 Shadcn）
- [ ] `tailwind.config.js` - Tailwind CSS 配置（如果使用）

#### 測試相關文件
- [ ] `vitest.setup.ts` - 測試環境設定
- [ ] 測試目錄結構（通常是 `__tests__` 或 `tests`）

#### 開發工具配置
- [ ] `.gitignore` 包含 `.kiro/` 相關規則
- [ ] `tsconfig.json` 適當的 TypeScript 配置

### 5. 建議下一步

請根據檢查結果，建議我：

1. **需要執行的指令**（如 `npx kiro-tdd-workflow setup`）
2. **需要建立的文件**（提供具體的文件內容建議）
3. **需要調整的配置**（如 package.json scripts）
4. **可以開始的第一個功能開發**（建議一個簡單的範例）

### 6. 驗證工作流程

最後，請幫我驗證 TDD 工作流程是否可以正常運作：

```bash
# 建議測試指令
「設計一個簡單的 useCounter composable」
```

如果一切設定正確，你應該能夠：
1. 理解我要設計的功能
2. 建立設計文件到 `.kiro/dev/designs/`
3. 遵循 `.kiro/steering/development.md` 中的開發準則
4. 提供完整的 TDD 四階段流程指導

---

## 常見問題

### Q: 如果 AI 說找不到某些文件怎麼辦？
A: 執行 `npx kiro-tdd-workflow setup` 來選擇適合的框架模板，或手動建立缺少的文件。

### Q: 如何更換框架模板？
A: 重新執行 `npx kiro-tdd-workflow setup` 並選擇新的專案類型。

### Q: 如何自定義開發準則？
A: 直接編輯 `.kiro/steering/development.md` 文件，加入你的專案特定規則。

### Q: 如何開始第一個功能開發？
A: 在 AI 助手中輸入：「設計 [功能名稱]」，例如「設計 useCounter composable」。

---

**準備好了嗎？將上面的內容複製給你的 AI 助手，開始你的 TDD 開發之旅！** 🚀