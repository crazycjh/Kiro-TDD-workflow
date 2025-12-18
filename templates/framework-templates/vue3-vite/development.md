---
inclusion: manual
---

# Vue 3 + Vite Development Guidelines & Best Practices

## 🚨 Must Read Before Development

### UI Component Development Process
When developing any UI component, **must** check in the following order:

1. **Element Plus** or **Ant Design Vue** - Check component library documentation
2. **Existing Project Components** - Check `src/components/` directory
3. **Create New Component** - Only when the first two cannot meet requirements

---

## Core Development Principles

### DRY Principle (Don't Repeat Yourself)
Avoid duplicate code and improve maintainability

### KISS Principle (Keep It Simple, Stupid)
Keep code simple and intuitive, avoid over-design

## Vue 3 + Vite Specific Guidelines

### Composition API Priority
- Prioritize Composition API
- Group logic using composables
- Use `ref` or `reactive` for reactive data

### Vite Directory Structure
- `src/components/` - Vue components
- `src/composables/` - Composable functions
- `src/views/` - Route pages
- `src/stores/` - State management
- `src/utils/` - Utility functions

### TypeScript Support
- Use `<script setup lang="ts">`
- Define complete Props interfaces
- Avoid using `any` type

### State Management (Pinia)
- Use Pinia for state management
- Use Composition API style

### Testing Framework (Vitest)
- Use Vitest as testing framework
- Use `@vue/test-utils` for Vue component testing

## Development Checklist

### New Feature Development
- [ ] Follow DRY principle
- [ ] Follow KISS principle
- [ ] Complete TypeScript type definitions
- [ ] Components use Composition API
- [ ] Responsive design

### UI Component Development
- [ ] Check if component library has corresponding component
- [ ] Check existing project components
- [ ] Component props have complete type definitions