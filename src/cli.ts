#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import inquirer from 'inquirer';
import { setupWorkflow, initProject, showHelp } from './commands';
const packageJson = require('../package.json');
const version = packageJson.version;

const program = new Command();

program
  .name('kiro-tdd')
  .description('Kiro TDD 開發工作流程工具')
  .version(version);

program
  .command('init')
  .description('在當前專案中初始化 TDD 工作流程')
  .option('-f, --force', '強制覆蓋現有檔案')
  .action(async (options) => {
    console.log(chalk.blue('🚀 初始化 Kiro TDD 工作流程...'));
    await initProject(options.force);
  });

program
  .command('setup')
  .description('設定 TDD 工作流程（互動式）')
  .action(async () => {
    console.log(chalk.blue('⚙️  設定 TDD 工作流程...'));
    await setupWorkflow();
  });

program
  .command('help-guide')
  .description('顯示詳細使用指南')
  .action(() => {
    showHelp();
  });

// 預設命令 - 顯示互動式選單
program
  .action(async () => {
    console.log(chalk.cyan.bold('\n🎯 Kiro TDD 工作流程工具\n'));
    
    const { action } = await inquirer.prompt([
      {
        type: 'list',
        name: 'action',
        message: '請選擇要執行的操作：',
        choices: [
          { name: '📁 初始化專案 TDD 工作流程', value: 'init' },
          { name: '⚙️  設定工作流程', value: 'setup' },
          { name: '📖 查看使用指南', value: 'help' },
          { name: '❌ 退出', value: 'exit' }
        ]
      }
    ]);

    switch (action) {
      case 'init':
        await initProject(false);
        break;
      case 'setup':
        await setupWorkflow();
        break;
      case 'help':
        showHelp();
        break;
      case 'exit':
        console.log(chalk.gray('👋 再見！'));
        process.exit(0);
    }
  });

program.parse();