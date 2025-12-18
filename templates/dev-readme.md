# Development Workflow Documentation

This directory contains documents and tools related to the TDD (Test-Driven Development) process.

## Directory Structure

```
.kiro/dev/
├── README.md                    # This document
├── tdd-workflow.md              # Complete TDD workflow
├── design-template.md           # Design document template
└── designs/                     # Feature design documents directory
    ├── README.md
    └── [feature-name].md        # Design documents for each feature
```

## Quick Start

### TDD Development Process

All new feature development follows these four stages:

#### Stage 0: Design Planning 📝
```
User: "Design [feature name]"
```
- Generate feature design document
- Follow all guidelines in `development.md`
- Design document serves as specification for subsequent development

#### Stage 1: Write Tests 🧪
```
User: "Write tests"
```
- Write unit tests based on design document
- Tests should fail (feature not implemented)
- Use Vitest testing framework

#### Stage 2: Implement Feature ⚙️
```
User: "Implement feature"
```
- Implement feature based on design document
- Make tests pass
- Follow all development guidelines

#### Stage 3: Run Tests ✅
```
User: "Run tests"
```
- Execute tests to confirm they pass
- Refactor and optimize if necessary
- Feature development complete

## Core Document Descriptions

### tdd-workflow.md
Complete TDD workflow documentation including:
- Detailed description of four stages
- Execution methods and completion conditions for each stage
- Development checklist
- Usage examples
- Quick command reference

### design-template.md
Standard template for feature design documents including:
- Feature overview
- Technical design
- Type definitions
- UI/UX design
- Internationalization planning
- Test case planning
- Development guidelines check
- Implementation steps

### designs/
Stores all feature design documents:
- One design document per feature
- Use kebab-case naming
- Based on design-template.md

## Development Guidelines

All design and implementation must follow the specifications in `.kiro/steering/development.md`:

### Core Principles
- **DRY Principle** - Avoid duplicate code
- **KISS Principle** - Keep simple and intuitive

### Technical Specifications
- TypeScript strict mode
- Vue 3 Composition API
- Native CSS + CSS variables
- Shadcn Vue components priority
- Complete internationalization support

### Code Quality
- Function length < 50 lines
- Nesting depth < 3 levels
- Component props < 10
- Single responsibility, easy to test

## Testing Framework

### Vitest
Project uses Vitest as testing framework:

```bash
# Run all tests
npm run test

# Run specific test
npx vitest run [test-file-path]

# Run tests with coverage
npx vitest run --coverage
```

### Test File Locations
- Composables: `composables/__tests__/[name].test.ts`
- Stores: `stores/__tests__/[name].test.ts`
- Components: `components/[Category]/__tests__/[Name].test.ts`
- Utils: `utils/__tests__/[name].test.ts`

## Usage Examples

### Example 1: Develop New Composable

```
# Stage 0: Design
User: "Design a useNotification composable"
→ Create designs/use-notification.md

# Stage 1: Test
User: "Write tests"
→ Create composables/__tests__/useNotification.test.ts

# Stage 2: Implementation
User: "Implement feature"
→ Create composables/useNotification.ts

# Stage 3: Verification
User: "Run tests"
→ Execute tests and confirm they pass
```

### Example 2: Develop New UI Component

```
# Stage 0: Design
User: "Design a StatusBadge component"
→ Create designs/status-badge-component.md

# Stage 1: Test
User: "Write tests"
→ Create components/UI/__tests__/StatusBadge.test.ts

# Stage 2: Implementation
User: "Implement feature"
→ Install Shadcn Badge component
→ Create components/UI/StatusBadge.vue

# Stage 3: Verification
User: "Run tests"
→ Execute tests and confirm they pass
```

## Important Reminders

### Must Follow
- ✅ Execute four stages in order
- ✅ Design document must be complete and compliant
- ✅ Each stage requires explicit user instruction
- ✅ All code follows development.md

### Prohibited
- ❌ Skip design stage and write tests directly
- ❌ Start implementation before testing
- ❌ AI automatically enters next stage
- ❌ Violate development guidelines

### Advantages
- 📝 Design document serves as specification and documentation
- 🧪 Test-first ensures code quality
- ⚙️ Implementation has clear goals and basis
- ✅ Test verification ensures feature correctness

## Quick Commands

```bash
# Stage 0
"Design [feature name]"
"Start design stage"

# Stage 1
"Write tests"
"Start stage 1"

# Stage 2
"Implement feature"
"Start stage 2"

# Stage 3
"Run tests"
"Start stage 3"

# Others
"Adjust design"
"Refactor code"
"View design document"
```

## Related Documents

- `.kiro/steering/development.md` - Development guidelines & best practices
- `.kiro/steering/structure.md` - Project structure & organization
- `.kiro/steering/tech.md` - Tech stack & development environment
- `.kiro/steering/product.md` - Product overview

## Support

For any questions or suggestions, please refer to:
1. `tdd-workflow.md` - Complete process documentation
2. `design-template.md` - Design document template
3. `development.md` - Development guidelines