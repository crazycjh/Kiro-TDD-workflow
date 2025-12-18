---
inclusion: manual
---

# Vue 3 + Nuxt 3 Development Guidelines (Native CSS Variables System)

## 🚨 Must Read Before Development

### UI Component Development Process
When developing any UI component, **must** check in the following order:

1. **Existing Project Components** - Check `components/` directory
2. **Vant Component Library** - Check mobile components
3. **Create New Component** - Only when the first two cannot meet requirements

---

## Core Development Principles

### DRY Principle (Don't Repeat Yourself)
Avoid duplicate code and improve maintainability:

**Component Reuse Strategy**
- Extract shared logic to `composables/`
- Create reusable UI components in `components/UI/`
- Use props and slots to improve component flexibility

**Style Reuse**
- **Use native CSS and CSS variables system** (`assets/styles/theme.css`)
- Consistently use CSS variables for theming design
- Avoid duplicate style definitions
- **Prohibit** hardcoding color values in components

### KISS Principle (Keep It Simple, Stupid)
Keep code simple and intuitive, avoid over-design

## Vue 3 + Nuxt 3 Specific Guidelines

### Composition API Priority
- Prioritize Composition API
- Group logic using composables
- Use `ref` or `reactive` for reactive data
- Use `computed` for computed properties

### Nuxt 3 Directory Structure
- `components/` - Vue components, auto-imported
- `composables/` - Composable functions, auto-imported
- `pages/` - Route pages, file-system based
- `stores/` - Pinia state management
- `plugins/` - Nuxt plugins
- `middleware/` - Route middleware

### TypeScript Strict Mode
- Avoid using `any` type, prioritize specific types or `unknown`
- All functions must explicitly define return types
- Props interfaces must be completely defined, including optional property markers

### Native CSS Variables System

**Project uses custom CSS variables system for theme switching:**

```css
/* assets/styles/theme.css */
:root {
  /* Base color variables */
  --dark-bg: #121212;
  --dark-text: #e0e0e0;
  --dark-surface: #1e1e1e;
  --dark-border: #333333;
  --light-bg: #f5f7fa;
  --light-text: #333333;
  --light-surface: #ffffff;
  --light-border: #e5e7eb;
  
  /* Global variables - default dark theme */
  --bg-color: var(--dark-bg);
  --text-color: var(--dark-text);
  --surface-color: var(--dark-surface);
  --border-color: var(--dark-border);
  --input-bg: rgba(255, 255, 255, 0.05);
  --hover-bg: rgba(255, 255, 255, 0.05);
  
  /* Functional colors */
  --primary-color: #3b82f6;
  --primary-dark: #2563eb;
  --success-color: #10b981;
  --warning-color: #f59e0b;
  --danger-color: #ef4444;
}

[data-theme="light"] {
  /* Light theme overrides */
  --bg-color: var(--light-bg);
  --text-color: var(--light-text);
  --surface-color: var(--light-surface);
  --border-color: var(--light-border);
  --input-bg: #f8f9fa;
  --hover-bg: #f1f3f4;
}
```

**Usage in components:**
```vue
<template>
  <div class="custom-card">
    <button class="submit-button">
      {{ t('common.submit') }}
    </button>
  </div>
</template>

<style scoped>
.custom-card {
  background: var(--surface-color);
  color: var(--text-color);
  border: 1px solid var(--border-color);
  border-radius: 0.5rem;
  padding: 1rem;
}

.submit-button {
  background: var(--primary-color);
  color: white;
  border: none;
  border-radius: 0.5rem;
  padding: 0.5rem 1rem;
  cursor: pointer;
  transition: all 0.2s;
}

.submit-button:hover:not(:disabled) {
  background: var(--primary-dark);
}
</style>
```

### UI Component Library (Vant)

**Vant mobile component usage:**
```vue
<template>
  <van-button type="primary" @click="handleSubmit">
    {{ t('common.submit') }}
  </van-button>
  
  <van-field
    v-model="value"
    :label="t('form.label')"
    :placeholder="t('form.placeholder')"
  />
</template>

<script setup lang="ts">
import { Button as VanButton, Field as VanField } from 'vant';
</script>
```

### Internationalization (Vue i18n)
- **Prohibit** writing display text directly in components
- All user-visible text must use i18n
- Language files located in `locales/` directory

```vue
<template>
  <button>{{ t('common.submit') }}</button>
</template>

<script setup lang="ts">
import { useI18n } from '~/composables/useI18n';
const { t } = useI18n();
</script>
```

### State Management (Pinia)
- Use Pinia for state management
- Store files located in `stores/` directory
- Use Composition API style

```typescript
export const useFeatureStore = defineStore('feature', () => {
  const items = ref<Item[]>([]);
  const loading = ref(false);
  
  async function fetchItems() {
    loading.value = true;
    // API call
    loading.value = false;
  }
  
  return { items, loading, fetchItems };
});
```

### Testing Framework (Vitest)
- Use Vitest as testing framework
- Use `@vue/test-utils` for Vue component testing
- Test file locations:
  - Composables: `composables/__tests__/[name].test.ts`
  - Components: `components/[Category]/__tests__/[Name].test.ts`
  - Stores: `stores/__tests__/[name].test.ts`

## Development Checklist

### New Feature Development
- [ ] Follow DRY principle (avoid duplicate code)
- [ ] Follow KISS principle (keep simple and intuitive)
- [ ] Use CSS variables (prohibit hardcoded colors)
- [ ] All text uses i18n (`t()` function)
- [ ] Complete TypeScript type definitions
- [ ] Components use Composition API
- [ ] Responsive design (Media Queries)
- [ ] Single responsibility functions, length < 50 lines
- [ ] Avoid deep nesting (< 3 levels)

### UI Component Development
- [ ] Check existing project components first
- [ ] Check Vant component library
- [ ] Use CSS variables for theme consistency
- [ ] Support dark/light theme switching
- [ ] Component props < 10
- [ ] Accessibility (a11y) considerations