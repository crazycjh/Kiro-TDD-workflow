---
inclusion: manual
---

# Vue 3 + Nuxt 3 Development Guidelines & Best Practices

## 🚨 Must Read Before Development

### UI Component Development Process
When developing any UI component, **must** check in the following order:

1. **Shadcn Vue** - Check https://www.shadcn-vue.com/docs/components
2. **Existing Project Components** - Check `components/` directory
3. **Create New Component** - Only when the first two cannot meet requirements

**Remember: Shadcn Vue provides 30+ high-quality components, including Button, Input, Select, Dialog, Card, Table, Form and other common components. Prioritizing them ensures consistency and reduces maintenance costs.**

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
Keep code simple and intuitive, avoid over-design:

**Simple Over Complex**
- Prioritize simple and direct solutions
- Avoid unnecessary abstraction and over-engineering
- One function does one thing, and does it well

**Readability First**
- Code should be self-explanatory, reducing comment requirements
- Use clear variable and function naming
- Avoid overly long functions (recommended < 50 lines)
- Avoid overly deep nesting (recommended < 3 levels)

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

### Shadcn Vue Component Usage Guidelines

**Installation (Only Correct Way):**
```bash
# ✅ Correct: Use official CLI installation
npx shadcn-vue@latest add button
npx shadcn-vue@latest add input
npx shadcn-vue@latest add dialog
```

**Important Rules:**
- **Prohibit** manually creating Shadcn component files
- **Prohibit** modifying Shadcn component core logic
- **Must** install only one component at a time (CLI limitation)

### Styling System

**Using Shadcn Vue + Tailwind CSS:**

**1. Use Shadcn's default semantic classes:**
```vue
<template>
  <div class="bg-background text-foreground border border-border rounded-lg p-4">
    <Button variant="default">{{ t('common.submit') }}</Button>
  </div>
</template>
```

**2. Custom colors - extend in `tailwind.config.js`:**
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        // Use CSS variables, so you can directly use bg-brand, text-brand, etc.
        brand: 'hsl(var(--brand))',
        'brand-foreground': 'hsl(var(--brand-foreground))',
        
        // Or define colors directly
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          900: '#1e3a8a',
        }
      }
    }
  }
}
```

**3. Define corresponding variables in CSS:**
```css
:root {
  --brand: 221.2 83.2% 53.3%;
  --brand-foreground: 210 40% 98%;
}

.dark {
  --brand: 217.2 91.2% 59.8%;
  --brand-foreground: 222.2 84% 4.9%;
}
```

**4. Then you can directly use Tailwind classes:**
```vue
<template>
  <div class="bg-brand text-brand-foreground">
    <div class="bg-primary-500 hover:bg-primary-600">
      Custom Brand Colors
    </div>
  </div>
</template>
```

**Avoid writing CSS directly:**
```vue
<!-- ❌ Avoid this -->
<style scoped>
.custom-style {
  background-color: hsl(var(--background));
}
</style>

<!-- ✅ Use Tailwind classes instead -->
<div class="bg-background">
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
- [ ] Check Shadcn Vue components first
- [ ] Check existing project components
- [ ] Use CSS variables for theme consistency
- [ ] Support dark/light theme switching
- [ ] Component props < 10
- [ ] Accessibility (a11y) considerations