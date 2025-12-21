import fs from 'fs-extra';
import path from 'path';
import chalk from 'chalk';
import inquirer from 'inquirer';

const KIRO_DIR = '.kiro';
const DEV_DIR = path.join(KIRO_DIR, 'dev');
const STEERING_DIR = path.join(KIRO_DIR, 'steering');
const DESIGNS_DIR = path.join(DEV_DIR, 'designs');

// 尋找專案根目錄
function findProjectRoot(startDir: string = process.cwd()): string {
  let currentDir = startDir;
  
  while (currentDir !== path.dirname(currentDir)) {
    // 檢查是否有專案標識檔案
    const indicators = [
      'package.json',
      'nuxt.config.ts',
      'nuxt.config.js',
      'next.config.js',
      'vite.config.ts',
      'vite.config.js',
      '.git'
    ];
    
    for (const indicator of indicators) {
      if (fs.existsSync(path.join(currentDir, indicator))) {
        return currentDir;
      }
    }
    
    // 向上一層目錄
    currentDir = path.dirname(currentDir);
  }
  
  // 如果找不到，回到原始目錄
  return startDir;
}

async function copyFrameworkSpecificFiles(projectType: string, language: string = 'en') {
  const templatesDir = path.join(__dirname, '../../templates');
  const frameworkTemplateDir = path.join(templatesDir, 'framework-templates', projectType);
  
  // 檢查是否有框架特定的模板
  if (await fs.pathExists(frameworkTemplateDir)) {
    // 根據語言選擇對應的開發準則文件
    let frameworkDevFile = path.join(frameworkTemplateDir, 'development.md');
    
    if (language === 'zh-TW') {
      const zhDevFile = path.join(frameworkTemplateDir, 'development.zh-TW.md');
      if (await fs.pathExists(zhDevFile)) {
        frameworkDevFile = zhDevFile;
      }
    }
    
    if (await fs.pathExists(frameworkDevFile)) {
      // 覆蓋通用的 development.md 為框架特定版本
      await fs.copy(frameworkDevFile, path.join(STEERING_DIR, 'development.md'));
      console.log(chalk.green(`✅ 已套用 ${projectType} 特定的開發準則`));
    }
  }
}

export async function initProject(force: boolean = false) {
  try {
    const currentDir = process.cwd();
    const projectRoot = findProjectRoot(currentDir);
    
    // 如果不在專案根目錄，詢問用戶
    if (projectRoot !== currentDir) {
      console.log(chalk.yellow(`🔍 偵測到專案根目錄: ${projectRoot}`));
      console.log(chalk.yellow(`📍 當前目錄: ${currentDir}`));
      
      const { useProjectRoot } = await inquirer.prompt([
        {
          type: 'confirm',
          name: 'useProjectRoot',
          message: '是否要在專案根目錄初始化 TDD 工作流程？',
          default: true
        }
      ]);
      
      if (useProjectRoot) {
        // 切換到專案根目錄
        process.chdir(projectRoot);
        console.log(chalk.green(`✅ 已切換到專案根目錄: ${projectRoot}`));
      }
    }
    
    const finalDir = process.cwd(); // 最終工作目錄
    
    // 檢查是否已存在 .kiro 目錄
    if (await fs.pathExists(KIRO_DIR) && !force) {
      console.log(chalk.yellow('🔍 檢測到已存在 .kiro 目錄'));
      
      // 檢查是否有用戶檔案（非模板檔案）
      const userFiles = [];
      if (await fs.pathExists(path.join(KIRO_DIR, 'specs'))) {
        userFiles.push('specs/');
      }
      
      // 檢查 designs 目錄是否有用戶建立的設計檔案
      const designsPath = path.join(DESIGNS_DIR);
      if (await fs.pathExists(designsPath)) {
        const designFiles = await fs.readdir(designsPath);
        const userDesignFiles = designFiles.filter(file => file !== 'README.md');
        if (userDesignFiles.length > 0) {
          userFiles.push(`designs/ (${userDesignFiles.length} 個設計檔案)`);
        }
      }
      
      if (userFiles.length > 0) {
        console.log(chalk.cyan('📁 發現以下用戶檔案將會保留：'));
        userFiles.forEach(file => console.log(`   • ${file}`));
      }
      
      const { overwrite } = await inquirer.prompt([
        {
          type: 'confirm',
          name: 'overwrite',
          message: userFiles.length > 0 
            ? '是否要更新 .kiro/ 內的模板檔案？（其他檔案不受影響）'
            : '是否要在 .kiro/ 目錄內初始化模板檔案？',
          default: false
        }
      ]);
      
      if (!overwrite) {
        console.log(chalk.yellow('⚠️  操作已取消'));
        return;
      }
    }

    // 選擇語言
    const { language } = await inquirer.prompt([
      {
        type: 'list',
        name: 'language',
        message: '選擇文件語言 / Choose document language:',
        choices: [
          { name: '繁體中文 (Traditional Chinese)', value: 'zh-TW' },
          { name: 'English', value: 'en' }
        ],
        default: 'zh-TW'
      }
    ]);

    // 創建目錄結構
    await fs.ensureDir(DEV_DIR);
    await fs.ensureDir(STEERING_DIR);
    await fs.ensureDir(DESIGNS_DIR);

    // 複製模板檔案
    const templatesDir = path.join(__dirname, '../../templates');
    
    // 根據語言選擇複製對應的模板檔案
    const getTemplateFile = (baseName: string) => {
      if (language === 'zh-TW') {
        const zhFile = `${baseName}.zh-TW.md`;
        const zhPath = path.join(templatesDir, zhFile);
        if (fs.existsSync(zhPath)) {
          return zhFile;
        }
      }
      return `${baseName}.md`;
    };
    
    // 複製 TDD 工作流程文件
    await fs.copy(
      path.join(templatesDir, getTemplateFile('tdd-workflow')),
      path.join(DEV_DIR, 'tdd-workflow.md')
    );

    // 複製設計模板
    await fs.copy(
      path.join(templatesDir, getTemplateFile('design-template')),
      path.join(DEV_DIR, 'design-template.md')
    );

    // 複製 README
    await fs.copy(
      path.join(templatesDir, getTemplateFile('dev-readme')),
      path.join(DEV_DIR, 'README.md')
    );

    // 開發準則將在 setup 階段根據框架類型複製

    // 創建 designs README（只有在不存在時才創建，避免覆蓋用戶修改）
    const designsReadmePath = path.join(DESIGNS_DIR, 'README.md');
    if (!await fs.pathExists(designsReadmePath)) {
      await fs.copy(
        path.join(templatesDir, getTemplateFile('designs-readme')),
        designsReadmePath
      );
    } else {
      console.log(chalk.yellow('ℹ️  保留現有的 designs/README.md'));
    }

    // 複製 AI 初始化指南
    await fs.copy(
      path.join(templatesDir, getTemplateFile('ai-initialization-guide')),
      path.join(DEV_DIR, 'ai-initialization-guide.md')
    );

    console.log(chalk.green('✅ TDD 工作流程初始化完成！'));
    console.log(chalk.cyan(`\n📁 已在 ${finalDir} 更新目錄結構：`));
    console.log(`${KIRO_DIR}/`);
    console.log(`├── dev/`);
    console.log(`│   ├── README.md`);
    console.log(`│   ├── tdd-workflow.md`);
    console.log(`│   ├── design-template.md`);
    console.log(`│   ├── ai-initialization-guide.md`);
    console.log(`│   └── designs/`);
    console.log(`│       └── README.md`);
    console.log(`└── steering/`);
    console.log(`    └── development.md`);
    
    console.log(chalk.green('\n🛡️  安全保護：'));
    console.log('• 不會影響其他檔案和資料夾');
    console.log('• 只在 .kiro/ 目錄內更新模板檔案');

    console.log(chalk.blue('\n🎯 下一步：'));
    console.log('1. 閱讀 .kiro/dev/README.md 了解工作流程');
    console.log('2. 執行 npx kiro-tdd-workflow setup 設定框架類型');
    console.log('3. 使用 .kiro/dev/ai-initialization-guide.md 與 AI 確認設定');
    console.log('4. 開始使用：「設計 [功能名稱]」');

  } catch (error) {
    console.error(chalk.red('❌ 初始化失敗：'), error);
    process.exit(1);
  }
}

// 自動偵測專案類型
function detectProjectType(): string | null {
  try {
    const packageJsonPath = path.join(process.cwd(), 'package.json');
    if (!fs.existsSync(packageJsonPath)) {
      return null;
    }
    
    const packageJson = fs.readJsonSync(packageJsonPath);
    const dependencies = { ...packageJson.dependencies, ...packageJson.devDependencies };
    
    // 檢查 Nuxt 3
    if (dependencies.nuxt && dependencies.vue) {
      // 檢查是否使用 Shadcn Vue
      if (dependencies['@shadcn/vue'] || dependencies['shadcn-vue'] || fs.existsSync('components.json')) {
        return 'vue3-nuxt3';
      }
      // 預設為原生 CSS 變數版本
      return 'vue3-nuxt3-native-css';
    }
    
    // 檢查 Next.js + React
    if (dependencies.next && dependencies.react) {
      return 'react-nextjs';
    }
    
    // 檢查 Vue 3 + Vite
    if (dependencies.vue && (dependencies.vite || dependencies['@vitejs/plugin-vue'])) {
      return 'vue3-vite';
    }
    
    // 檢查是否為 TypeScript 專案
    if (dependencies.typescript || fs.existsSync('tsconfig.json')) {
      return 'typescript';
    }
    
    return null;
  } catch (error) {
    return null;
  }
}

export async function setupWorkflow() {
  try {
    // 檢查 development.md 是否已存在
    const developmentPath = path.join(STEERING_DIR, 'development.md');
    const developmentExists = await fs.pathExists(developmentPath);
    
    if (developmentExists) {
      console.log(chalk.yellow('⚠️  development.md 已存在於 .kiro/steering/ 目錄'));
      const { overwrite } = await inquirer.prompt([
        {
          type: 'confirm',
          name: 'overwrite',
          message: '是否要覆蓋現有的 development.md？',
          default: false
        }
      ]);
      
      if (!overwrite) {
        console.log(chalk.blue('✅ 保留現有的 development.md 文件'));
        console.log(chalk.cyan('💡 你可以手動編輯 .kiro/steering/development.md 來自定義開發準則'));
        return;
      }
    }
    
    // 自動偵測專案類型
    const detectedType = detectProjectType();
    
    // 顯示偵測結果
    if (detectedType) {
      const typeNames: Record<string, string> = {
        'vue3-nuxt3': 'Vue 3 + Nuxt 3 (Shadcn Vue)',
        'vue3-nuxt3-native-css': 'Vue 3 + Nuxt 3 (原生 CSS 變數)',
        'react-nextjs': 'React + Next.js (Shadcn/ui)',
        'vue3-vite': 'Vue 3 + Vite',
        'typescript': '通用 TypeScript 專案'
      };
      console.log(chalk.green(`🔍 自動偵測到專案類型: ${typeNames[detectedType] || detectedType}`));
    }
    
    const choices = [
      { name: 'Vue 3 + Nuxt 3 (Shadcn Vue)', value: 'vue3-nuxt3' },
      { name: 'Vue 3 + Nuxt 3 (原生 CSS 變數)', value: 'vue3-nuxt3-native-css' },
      { name: 'React + Next.js (Shadcn/ui)', value: 'react-nextjs' },
      { name: 'Vue 3 + Vite', value: 'vue3-vite' },
      { name: '通用 TypeScript 專案', value: 'typescript' },
      { name: '跳過，建立空白 development.md', value: 'skip' },
      { name: '其他', value: 'other' }
    ];
    
    const answers = await inquirer.prompt([
      {
        type: 'list',
        name: 'language',
        message: '選擇文件語言 / Choose document language:',
        choices: [
          { name: '繁體中文 (Traditional Chinese)', value: 'zh-TW' },
          { name: 'English', value: 'en' }
        ],
        default: 'zh-TW'
      },
      {
        type: 'list',
        name: 'projectType',
        message: '請選擇專案類型或跳過：',
        choices,
        default: detectedType ? choices.findIndex(c => c.value === detectedType) : 0
      },
      {
        type: 'input',
        name: 'testDir',
        message: '測試檔案目錄：',
        default: '__tests__',
        when: (answers) => answers.projectType !== 'skip'
      }
    ]);

    // 處理跳過選項
    if (answers.projectType === 'skip') {
      // 複製空白的 development.md 模板
      const templatesDir = path.join(__dirname, '../../templates');
      const emptyTemplate = answers.language === 'zh-TW' ? 'empty-development.zh-TW.md' : 'empty-development.md';
      await fs.copy(
        path.join(templatesDir, emptyTemplate),
        developmentPath
      );
      console.log(chalk.green('✅ 已建立空白的 development.md 文件'));
      console.log(chalk.yellow('\n⚠️  重要提醒：'));
      console.log('   這是一個空白模板，你需要填入具體的開發準則才能讓 AI 助手正確工作');
      console.log(chalk.cyan('\n📝 下一步：'));
      console.log('1. 編輯 .kiro/steering/development.md 填入你的專案規範');
      console.log('2. 使用 .kiro/dev/ai-initialization-guide.md 與 AI 確認設定');
      console.log('3. 參考範例：tdd-workflow-package/templates/framework-templates/');
      console.log(chalk.blue('\n💡 建議：先填入技術棧和基本規範，其他可以逐步完善'));
      return;
    }

    // 根據選擇生成配置
    const config = {
      projectType: answers.projectType,
      testDir: answers.testDir,
      createdAt: new Date().toISOString()
    };

    // 保存配置
    await fs.writeJson(path.join(KIRO_DIR, 'tdd-config.json'), config, { spaces: 2 });

    console.log(chalk.green('✅ TDD 工作流程設定完成！'));
    console.log(chalk.cyan('\n📋 設定摘要：'));
    console.log(`專案類型: ${answers.projectType}`);
    console.log(`測試目錄: ${answers.testDir}`);

    // 複製框架特定的開發準則
    await copyFrameworkSpecificFiles(answers.projectType, answers.language);

    // 根據專案類型提供特定建議
    if (answers.projectType === 'vue3-nuxt3') {
      console.log(chalk.blue('\n💡 Vue 3 + Nuxt 3 專案建議：'));
      console.log('• 使用 @nuxt/test-utils 進行測試');
      console.log('• 組件放在 components/ 目錄');
      console.log('• Composables 放在 composables/ 目錄');
      console.log('• 頁面放在 pages/ 目錄');
      console.log('• 優先使用 Shadcn Vue 組件');
    } else if (answers.projectType === 'react-nextjs') {
      console.log(chalk.blue('\n💡 React + Next.js 專案建議：'));
      console.log('• 使用 Jest + Testing Library 進行測試');
      console.log('• 組件放在 components/ 目錄');
      console.log('• 自定義 Hooks 放在 hooks/ 目錄');
      console.log('• 使用 App Router (Next.js 13+)');
      console.log('• 優先使用 Shadcn/ui 組件');
    } else if (answers.projectType === 'vue3-vite') {
      console.log(chalk.blue('\n💡 Vue 3 + Vite 專案建議：'));
      console.log('• 使用 Vitest 進行測試');
      console.log('• 組件放在 src/components/ 目錄');
      console.log('• Composables 放在 src/composables/ 目錄');
      console.log('• 使用 Pinia 進行狀態管理');
    }

  } catch (error) {
    console.error(chalk.red('❌ 設定失敗：'), error);
  }
}

export function showHelp() {
  console.log(chalk.cyan.bold('\n📖 Kiro TDD 工作流程使用指南\n'));
  
  console.log(chalk.yellow('🚀 快速開始：'));
  console.log('1. npx kiro-tdd-workflow init    # 初始化工作流程');
  console.log('2. 閱讀 .kiro/dev/README.md     # 了解工作流程');
  console.log('3. 開始開發新功能               # 使用四階段流程\n');

  console.log(chalk.yellow('📋 TDD 四階段流程：'));
  console.log('階段 0: 設計規劃 📝');
  console.log('  • 需求分析與方案討論');
  console.log('  • 產生完整設計文件');
  console.log('  • 指令：「設計 [功能名稱]」\n');

  console.log('階段 1: 撰寫測試 🧪');
  console.log('  • 根據設計文件撰寫測試');
  console.log('  • 測試應該失敗（Red）');
  console.log('  • 指令：「撰寫測試」\n');

  console.log('階段 2: 實作功能 ⚙️');
  console.log('  • 實作功能讓測試通過');
  console.log('  • 遵循所有開發準則');
  console.log('  • 指令：「實作功能」\n');

  console.log('階段 3: 執行測試 ✅');
  console.log('  • 執行測試確認通過（Green）');
  console.log('  • 重構優化（Refactor）');
  console.log('  • 指令：「執行測試」\n');

  console.log(chalk.yellow('🛠️  可用指令：'));
  console.log('kiro-tdd init           # 初始化專案');
  console.log('kiro-tdd setup          # 設定工作流程');
  console.log('kiro-tdd help-guide     # 顯示此指南');
  console.log('kiro-tdd                # 互動式選單\n');

  console.log(chalk.yellow('📁 目錄結構：'));
  console.log('.kiro/');
  console.log('├── dev/');
  console.log('│   ├── README.md                    # 工作流程說明');
  console.log('│   ├── tdd-workflow.md              # 完整流程文件');
  console.log('│   ├── design-template.md           # 設計文件模板');
  console.log('│   ├── ai-initialization-guide.md   # AI 初始化指南');
  console.log('│   └── designs/                     # 功能設計文件');
  console.log('└── steering/');
  console.log('    └── development.md               # 開發準則\n');

  console.log(chalk.yellow('🎯 核心原則：'));
  console.log('• DRY 原則 - 避免重複程式碼');
  console.log('• KISS 原則 - 保持簡單直觀');
  console.log('• TypeScript 嚴格模式');
  console.log('• 測試驅動開發');
  console.log('• 組件化設計\n');

  console.log(chalk.green('💡 更多資訊請查看：'));
  console.log('• GitHub: https://github.com/kiro-team/tdd-workflow');
  console.log('• 文檔: .kiro/dev/tdd-workflow.md');
}