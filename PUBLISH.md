# 發布 Kiro TDD Workflow 套件指南

## 準備發布

### 1. 建置套件

```bash
cd tdd-workflow-package
npm install
npm run build
```

### 2. 測試套件

```bash
# 本地測試
npm link
npx kiro-tdd-workflow --help

# 測試初始化功能
mkdir test-project
cd test-project
npx kiro-tdd-workflow init
```

### 3. 檢查套件內容

```bash
npm pack --dry-run
```

## 發布到 npm

### 1. 登入 npm

```bash
npm login
```

### 2. 發布套件

```bash
# 首次發布
npm publish

# 更新版本後發布
npm version patch  # 或 minor, major
npm publish
```

### 3. 驗證發布

```bash
# 檢查套件是否可用
npx kiro-tdd-workflow@latest --version

# 測試安裝
npm install -g kiro-tdd-workflow
kiro-tdd --help
```

## 使用方式

### 用戶安裝使用

```bash
# 直接使用（推薦）
npx kiro-tdd-workflow init

# 或全域安裝
npm install -g kiro-tdd-workflow
kiro-tdd init
```

### 在專案中使用

```bash
# 1. 初始化 TDD 工作流程
npx kiro-tdd-workflow init

# 2. 查看生成的文件
ls -la .kiro/dev/
ls -la .kiro/steering/

# 3. 開始使用 TDD 流程
# 在 AI 助手中：
「設計 useNotification composable」
「撰寫測試」
「實作功能」
「執行測試」
```

## 套件特色

### 🎯 完整的 TDD 工作流程
- 四階段開發流程：設計 → 測試 → 實作 → 驗證
- 標準化的設計文件模板
- 完整的開發準則和最佳實踐

### 📝 豐富的文檔和模板
- `tdd-workflow.md` - 完整流程說明（3000+ 行）
- `design-template.md` - 標準設計模板
- `development.md` - 開發準則（2000+ 行）
- 互動式 CLI 工具

### ⚙️ 技術棧支援
- Vue 3 + Nuxt 3 專案優化
- TypeScript 嚴格模式
- Shadcn Vue 組件整合
- Vitest 測試框架
- Pinia 狀態管理
- Vue i18n 國際化

### 🛠️ 開發工具
- 互動式 CLI 介面
- 專案初始化工具
- 設定向導
- 使用指南

## 版本管理

### 語義化版本

- `1.0.0` - 初始發布版本
- `1.0.x` - Bug 修復
- `1.x.0` - 新功能
- `x.0.0` - 重大變更

### 更新日誌

記錄在 `CHANGELOG.md` 中：

```markdown
## [1.0.0] - 2024-12-16

### Added
- 初始發布
- 完整的 TDD 四階段工作流程
- 標準化設計文件模板
- 開發準則和最佳實踐
- 互動式 CLI 工具
```

## 維護指南

### 更新套件

1. 修改源碼
2. 更新版本號：`npm version patch`
3. 建置：`npm run build`
4. 測試：本地測試功能
5. 發布：`npm publish`

### 處理問題

1. 收集用戶反饋
2. 在 GitHub Issues 中追蹤
3. 修復問題並測試
4. 發布修復版本

### 文檔維護

1. 保持 README.md 更新
2. 更新使用範例
3. 維護 CHANGELOG.md
4. 更新模板文件

## 推廣策略

### 目標用戶
- Vue 3 / Nuxt 3 開發者
- 追求程式碼品質的團隊
- 想要標準化開發流程的專案
- TDD 實踐者

### 推廣管道
- GitHub 開源專案
- npm 套件庫
- 技術部落格文章
- 開發者社群分享
- 會議演講

### 使用場景
- 新專案初始化
- 團隊開發規範統一
- TDD 學習和實踐
- 程式碼品質提升
- 開發效率優化

## 支援和社群

### 文檔資源
- GitHub README
- 套件內建文檔
- 使用範例
- 最佳實踐指南

### 社群支援
- GitHub Issues
- 討論區
- 技術部落格
- 開發者社群

### 貢獻指南
- 歡迎提交 Issue
- 接受 Pull Request
- 文檔改進建議
- 功能需求討論