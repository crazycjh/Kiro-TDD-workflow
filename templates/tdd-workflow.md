# TDD Development Workflow

## Overview

This document defines the feature development process based on Test-Driven Development (TDD). Depending on task complexity, you can choose between complete workflow or simplified workflow.

## Applicable Scenarios

### Complete TDD Workflow (Four Stages)
Suitable for:
- ✅ New feature development
- ✅ Complex bug fixes (involving multiple files or logic changes)
- ✅ Refactoring large features
- ✅ Adding Composables, Stores, or complex components

### Simplified Workflow (Skip Design Stage)
Suitable for:
- ✅ Simple bug fixes (single file, clear problem)
- ✅ UI style adjustments (colors, spacing, layout)
- ✅ Text corrections or translation updates
- ✅ Minor feature adjustments (with clear implementation approach)

### Direct Modification (No Testing Required)
Suitable for:
- ✅ Pure UI style fine-tuning
- ✅ Text content updates
- ✅ Comments or documentation updates
- ✅ Configuration file adjustments

## Complete Development Process

### Stage 0: Requirements Analysis & Design Planning 📝

**Goal:** Through analysis, discussion, and confirmation, generate complete feature design document

**Execution:**
```
User: "Design XXX feature" or "Start design stage"
```

#### Step 0.1: Requirements Analysis 📋

**AI automatically performs the following analysis:**

1. **Read Project Architecture Information (from Steering files)**
   - `.kiro/steering/structure.md` - Project structure, directory organization, file naming conventions (if exists)
   - `.kiro/steering/tech.md` - Tech stack, available packages, development commands (if exists)
   - `.kiro/steering/product.md` - Product positioning, core features, target users (if exists)
   - `.kiro/steering/development.md` - **Core development guidelines & framework-specific specifications**

2. **Check Existing Resources (from actual code)**
   - Component directories - Check for reusable components
   - Logic reuse directories - Check for reusable logic
   - State management directories - Existing state management
   - UI component libraries - Check corresponding component libraries based on framework

3. **Understand Requirements**
   - Clarify feature purpose and use cases
   - Identify files to create or modify
   - Analyze data flow and state management needs
   - Confirm UI/UX requirements

#### Step 0.2: Solution Discussion 💡

**AI proposes implementation solutions:**

1. **Propose 2-3 possible implementation solutions**
   - Solution 1: [Simple approach]
   - Solution 2: [Balanced approach]
   - Solution 3: [Advanced approach] (if applicable)

2. **Each solution must explain:**
   - Technical implementation approach and architectural decisions
   - Whether it follows DRY principle (avoid duplication)
   - Whether it follows KISS principle (keep simple)
   - Whether it follows TypeScript strict mode
   - Performance and security impact
   - Maintainability and extensibility

3. **Recommended Solution**
   - Recommend the most suitable solution based on requirement complexity
   - Explain reasoning for recommendation

#### Step 0.3: Generate Design Document 📝

**After user confirms solution, AI generates complete design document:**

**Output Location:**
- `.kiro/dev/designs/[feature-name].md`

**Design document must include:**

1. **Feature Overview**
2. **Technical Design**
3. **Type Definitions**
4. **UI/UX Design**
5. **Internationalization Planning**
6. **Test Case Planning**
7. **Development Guidelines Check**
8. **Implementation Steps**

**Completion Conditions:**
- Design document is complete and complies with all development guidelines
- User reviews and confirms design direction
- **Wait for developer instruction to enter Stage 1**

---

### Stage 1: Write Tests 🧪

**Goal:** Write unit tests based on design document

**Execution:**
```
User: "Write tests" or "Start stage 1"
```

**Prerequisites:**
- Stage 0 design document completed and confirmed

**Execution Content:**
1. Read test case planning from design document
2. Create test files in corresponding directories (`*.test.ts` or `*.spec.ts`)
3. Write test cases:
   - Basic functionality tests
   - Boundary condition tests
   - Error handling tests
   - Type checking tests

**Test File Locations:**
- Composables: `composables/__tests__/[name].test.ts`
- Stores: `stores/__tests__/[name].test.ts`
- Components: `components/[Category]/__tests__/[Name].test.ts`
- Utils: `utils/__tests__/[name].test.ts`

**Expected Results:**
- Tests should fail (Red) because feature is not yet implemented
- Test code is clear and readable
- Tests cover all designed functionality points

**Completion Conditions:**
- Test files created successfully
- User confirms test cases meet requirements
- **Wait for developer instruction to enter Stage 2**

---

### Stage 2: Implement Feature ⚙️

**Goal:** Implement feature based on design document to make tests pass

**Execution:**
```
User: "Implement feature" or "Start stage 2"
```

**Prerequisites:**
- Stage 1 tests have been written

**Execution Content:**
1. Strictly follow technical design in design document
2. Implement minimum viable feature (make tests pass)
3. Follow all development guidelines in `development.md`

**Implementation Checklist:**

**Code Quality**
- [ ] Follow DRY principle (no duplicate code)
- [ ] Follow KISS principle (simple and intuitive)
- [ ] Single responsibility functions, length < 50 lines
- [ ] Avoid nesting depth > 3 levels
- [ ] Use clear naming

**TypeScript**
- [ ] Avoid using `any` type
- [ ] All functions have explicit return types
- [ ] Complete Props interface definitions
- [ ] Type organization follows strategy

**UI Development**
- [ ] Prioritize Shadcn Vue components
- [ ] Use CSS variables (no hardcoded colors)
- [ ] Support dark/light themes
- [ ] Responsive design (Media Queries)
- [ ] Component props < 10

**Internationalization**
- [ ] All text uses `t()` function
- [ ] Add translations in both `en-US.ts` and `zh-TW.ts`
- [ ] Placeholders also use i18n
- [ ] Clear translation key structure

**Vue 3 Best Practices**
- [ ] Use Composition API
- [ ] Extract reusable logic to composables
- [ ] Appropriate use of `ref`/`reactive`/`computed`

**Completion Conditions:**
- Feature implementation complete
- Code complies with all development guidelines
- **Wait for developer instruction to enter Stage 3**

---

### Stage 3: Execute Tests & Verification ✅

**Goal:** Execute tests to confirm feature correctness

**Execution:**
```
User: "Run tests" or "Start stage 3"
```

**Prerequisites:**
- Stage 2 feature implementation completed

**Execution Content:**
1. Execute test commands
2. Check test results
3. Refactor and optimize if necessary

**Test Commands:**
```bash
# Run all tests
npm run test

# Run specific test file
npx vitest run [test-file-path]

# Run tests with coverage
npx vitest run --coverage
```

**Test Result Handling:**

**✅ Tests Pass (Green)**
- Check if code needs refactoring
- Confirm compliance with all development guidelines
- Feature development complete

**❌ Tests Fail (Red)**
- Analyze failure reasons
- Return to Stage 2 to fix implementation
- Or return to Stage 1 to adjust tests

**Refactoring Considerations (Refactor)**
- Is there duplicate code that can be extracted?
- Are functions too long or complex?
- Is naming clear?
- Does it follow KISS principle?

**Completion Conditions:**
- All tests pass
- Code optimized and refactored
- Feature development complete

---

## Simplified Workflow (Bug Fixes / Minor Features)

### When to Use Simplified Workflow

Skip "Stage 0: Design Planning" when encountering:

**Simple Bug Fixes:**
- Problem is clear, solution is obvious
- Only need to modify single file or few files
- No architectural changes involved

**UI Adjustments:**
- Style fine-tuning (colors, spacing, fonts)
- Responsive issue fixes
- Theme-related adjustments

**Minor Features:**
- Similar implementation already exists as reference
- No new type definitions needed
- No complex logic involved

### Simplified Workflow Steps

#### Step 1: Describe Problem or Requirement
```
Fix Bug: MachineList filter button displays incorrectly on mobile
```

or

```
Adjust UI: Change StatusBadge border radius to 8px
```

#### Step 2: Direct Implementation (Optional Testing)
```
User: "Fix this problem" or "Implement this adjustment"
```

AI will:
1. Analyze the problem
2. Propose solution
3. Directly modify code
4. Suggest additional testing if logic changes are involved

#### Step 3: Verification
```
User: "Test fix results" or manual verification
```

---

## Important Reminders

### Stage Order & Control
- **Must** execute in order: Design → Test → Implement → Verify
- **Cannot** skip design stage and write tests directly
- **Cannot** start implementation before testing
- **Must stop after each stage completion and wait for explicit developer instruction**
- **AI must never automatically enter the next stage under any circumstances**

### Importance of Design Document
- Design document is the "specification" that all subsequent stages depend on
- Design must follow all guidelines in `development.md`
- Can only proceed to next stage after design confirmation

### Manual Control Principle
- **Each stage requires explicit user instruction to execute**
- **AI will absolutely never automatically enter the next stage**
- **After Stage 2 completion, must wait for developer to say "run tests"**
- Users can adjust design document at any time
- Users can request re-implementation or test modification

---

## Quick Command Reference

### Complete TDD Workflow
```bash
# Stage 0: Requirements Analysis & Design Planning
"Design [feature name]"
"Start design stage"
"Design planning: [requirement description]"

# Stage 0 Interaction
"I choose solution [1/2/3]"
"Solution X but adjust [explanation]"
"These three solutions don't fit, I want [explanation]"
"Need more information: [question]"

# Stage 1: Write Tests
"Write tests"
"Start stage 1"

# Stage 2: Implement Feature
"Implement feature"
"Start stage 2"

# Stage 3: Execute Tests
"Run tests"
"Start stage 3"

# Others
"Adjust design"
"Refactor code"
"View design document"
"Return to solution discussion"
```

### Simplified Workflow
```bash
# Bug Fixes
"Fix Bug: [problem description]"
"Fix: [brief description]"

# UI Adjustments
"Adjust UI: [adjustment content]"
"Style adjustment: [description]"

# Minor Features
"Add feature: [brief description]"
"Adjust: [description]"

# Verification
"Test fix results"
"Verify functionality"
```

### Workflow Selection
```bash
# Unsure which workflow to use
"I want to [do what], which workflow should I use?"

# Upgrade from simplified to complete
"This problem is more complex, switch to complete TDD workflow"
```