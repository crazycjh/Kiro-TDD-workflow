# Development Guidelines

> ⚠️ **Important: This is a blank template that requires you to fill in specific content**
> 
> This file is an important reference for AI assistants. Please fill in your project-specific specifications.
> Blank sections will prevent AI from providing accurate development suggestions.
> 
> 🎯 **Minimum Requirements:** Please fill in at least the "Tech Stack" and "Project Structure" sections
> 📖 **Reference Examples:** Check complete examples in `templates/framework-templates/`

---

Please customize the following content based on your project requirements:

## Tech Stack

> 🔥 **Required Item** - AI needs to know your tech stack to provide correct suggestions

- **Frontend Framework:** <!-- e.g., Vue 3, React, Angular -->
- **State Management:** <!-- e.g., Pinia, Vuex, Redux, Zustand -->
- **UI Component Library:** <!-- e.g., Vant, Ant Design, Material UI, Shadcn -->
- **Testing Framework:** <!-- e.g., Vitest, Jest, Cypress -->
- **Styling Solution:** <!-- e.g., CSS Variables, Tailwind CSS, Styled Components -->

## Development Standards

### Code Style
- Use TypeScript strict mode
- Follow ESLint rules
- Unified code formatting

### Component Development
- Component naming convention: <!-- e.g., PascalCase.vue -->
- Props definition standard: <!-- e.g., Use TypeScript interface definitions -->
- Event handling standard: <!-- e.g., Use emit to define events -->

### Testing Standards
- Test file location: <!-- e.g., __tests__ directory or .test.ts suffix -->
- Test coverage requirement: <!-- e.g., 80% or above -->
- Test naming convention: <!-- e.g., describe + it structure -->

## Project Structure

### Directory Organization

> 🔥 **Required Item** - Please fill in your actual project structure

```
<!-- Please fill in your actual directory structure, for example:
src/
├── components/     # Component directory
├── composables/    # Composable functions
├── pages/          # Page files
├── stores/         # State management
└── utils/          # Utility functions

Or Nuxt 3 structure:
├── components/     # Vue components
├── composables/    # Composable functions
├── pages/          # Route pages
├── stores/         # Pinia state management
├── assets/         # Static assets
└── public/         # Public files
-->
```

### File Naming
- Components: `PascalCase.vue`
- Pages: `kebab-case.vue`
- Utility functions: `camelCase.ts`
- Constants: `UPPER_SNAKE_CASE.ts`

## Best Practices

### DRY Principle (Don't Repeat Yourself)
- Extract shared logic to composables
- Create reusable components
- Unified API calling approach

### KISS Principle (Keep It Simple, Stupid)
- Prioritize simple and direct solutions
- Avoid over-abstraction and complex design
- Single responsibility components, easy to understand

### TypeScript Usage
- Avoid using `any` type
- Complete interface definitions
- Explicit function return types

## Development Workflow

### TDD Four-Stage Process
1. **Design Stage** - Requirements analysis and solution design
2. **Testing Stage** - Write test cases
3. **Implementation Stage** - Implement features to make tests pass
4. **Refactoring Stage** - Optimize code quality

### Git Commit Standards
- feat: New features
- fix: Bug fixes
- docs: Documentation updates
- style: Code formatting adjustments
- refactor: Refactoring
- test: Test-related

---

## ✅ Completion Checklist

Before starting to use the TDD workflow, please confirm completion of:

- [ ] **Tech Stack** - Fill in all frameworks and tools used
- [ ] **Project Structure** - Update to your actual directory structure
- [ ] **Component Naming Convention** - Define clear naming rules
- [ ] **Testing Standards** - Specify test file locations and naming
- [ ] **File Naming** - Confirm naming conventions for various file types

💡 **Tips:** 
- Reference complete examples in `tdd-workflow-package/templates/framework-templates/`
- Use `.kiro/dev/ai-initialization-guide.md` to confirm setup with AI
- You can start with basic items and gradually improve other content
- Regularly review and update these guidelines

🚀 **After Completion:** Input "Design [feature name]" in your AI assistant to start your first TDD development!