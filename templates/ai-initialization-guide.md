# AI Initialization Guide

This document helps you confirm with your AI assistant which TDD workflow files are missing from your project.

## Usage

Copy the content of this document to your AI assistant and let the AI help you check the project status and suggest files that need to be created.

---

## Instructions for AI Assistant

Hello! I just initialized the TDD workflow using `npx kiro-tdd-workflow init`. Please help me check the following items:

### 1. Check Directory Structure

Please confirm whether the following directories and files exist in my project:

```
.kiro/
├── dev/
│   ├── README.md              # Workflow documentation
│   ├── tdd-workflow.md        # Complete process documentation
│   ├── design-template.md     # Design document template
│   └── designs/               # Feature design documents directory
│       └── README.md
└── steering/
    └── development.md         # Development guidelines (may need setup)
```

### 2. Check Development Guidelines File

Please check if `.kiro/steering/development.md` exists:

- **If it doesn't exist**: Please suggest I run `npx kiro-tdd-workflow setup` to choose a suitable framework template
- **If it exists but doesn't match my project**: Please suggest I re-run setup or manually adjust

### 3. Confirm Project Type

My project uses the following tech stack:
- [ ] Vue 3 + Nuxt 3 (Shadcn Vue)
- [ ] Vue 3 + Nuxt 3 (Native CSS Variables)  
- [ ] React + Next.js (Shadcn/ui)
- [ ] Vue 3 + Vite
- [ ] Generic TypeScript Project
- [ ] Other: _____________

**If I chose "Skip, create blank development.md":**
Please help me check if the blank template is suitable and suggest what specific content I need to fill in.

Please suggest a suitable development guidelines template based on my tech stack.

### 4. Check Missing Files

Please help me confirm if the following files need to be created:

#### Project Configuration Files
- [ ] `vitest.config.ts` - Vitest testing configuration
- [ ] `components.json` - Shadcn component configuration (if using Shadcn)
- [ ] `tailwind.config.js` - Tailwind CSS configuration (if using)

#### Testing Related Files
- [ ] `vitest.setup.ts` - Test environment setup
- [ ] Test directory structure (usually `__tests__` or `tests`)

#### Development Tool Configuration
- [ ] `.gitignore` includes `.kiro/` related rules
- [ ] `tsconfig.json` appropriate TypeScript configuration

### 5. Suggest Next Steps

Based on the check results, please suggest:

1. **Commands to execute** (such as `npx kiro-tdd-workflow setup`)
2. **Files to create** (provide specific file content suggestions)
3. **Configurations to adjust** (such as package.json scripts)
4. **First feature development to start** (suggest a simple example)

### 6. Verify Workflow

Finally, please help me verify if the TDD workflow can work properly:

```bash
# Suggested test command
"Design a simple useCounter composable"
```

If everything is set up correctly, you should be able to:
1. Understand the feature I want to design
2. Create design documents in `.kiro/dev/designs/`
3. Follow the development guidelines in `.kiro/steering/development.md`
4. Provide complete TDD four-stage process guidance

---

## Frequently Asked Questions

### Q: What if AI says it can't find certain files?
A: Run `npx kiro-tdd-workflow setup` to choose a suitable framework template, or manually create the missing files.

### Q: How to change framework template?
A: Re-run `npx kiro-tdd-workflow setup` and select a new project type.

### Q: How to customize development guidelines?
A: Directly edit the `.kiro/steering/development.md` file and add your project-specific rules.

### Q: How to start the first feature development?
A: Input in your AI assistant: "Design [feature name]", for example "Design useCounter composable".

---

**Ready? Copy the above content to your AI assistant and start your TDD development journey!** 🚀