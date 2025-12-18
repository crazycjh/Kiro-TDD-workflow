---
inclusion: manual
---

# React + Next.js Development Guidelines & Best Practices

## 🚨 Must Read Before Development

### UI Component Development Process
When developing any UI component, **must** check in the following order:

1. **Shadcn/ui** - Check https://ui.shadcn.com/docs/components
2. **Existing Project Components** - Check `components/` directory
3. **Create New Component** - Only when the first two cannot meet requirements

---

## Core Development Principles

### DRY Principle (Don't Repeat Yourself)
Avoid duplicate code and improve maintainability:

**Component Reuse Strategy**
- Extract shared logic to `hooks/` or `lib/`
- Create reusable UI components in `components/ui/`
- Use props and composition to improve component flexibility

### KISS Principle (Keep It Simple, Stupid)
Keep code simple and intuitive, avoid over-design:

**Simple Over Complex**
- Prioritize simple and direct solutions
- Avoid unnecessary abstraction and over-engineering
- One function does one thing, and does it well

## React + Next.js Specific Guidelines

### React Hooks Priority
- Prioritize functional components and Hooks
- Custom Hooks go in `hooks/` directory
- Use `useState`, `useEffect`, `useMemo`, `useCallback`, etc.

### Next.js Directory Structure
- `app/` - App Router (Next.js 13+)
- `components/` - React components
- `hooks/` - Custom Hooks
- `lib/` - Utility functions and configurations
- `public/` - Static assets

### TypeScript Strict Mode
- Avoid using `any` type
- All components must define Props interfaces
- Use generics to improve type safety

### Shadcn/ui Component Usage Guidelines

**Installation:**
```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add input
npx shadcn-ui@latest add dialog
```

### Styling System

**Using Shadcn/ui + Tailwind CSS:**

**1. Use Shadcn's default semantic classes:**
```tsx
export function CustomComponent() {
  return (
    <div className="bg-background text-foreground border border-border rounded-lg p-4">
      <Button variant="default">Submit</Button>
    </div>
  );
}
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
/* globals.css */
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
```tsx
export function BrandComponent() {
  return (
    <div className="bg-brand text-brand-foreground">
      <div className="bg-primary-500 hover:bg-primary-600">
        Custom Brand Colors
      </div>
    </div>
  );
}
```

**Avoid writing inline styles directly:**
```tsx
// ❌ Avoid this
const customStyles = {
  backgroundColor: 'hsl(var(--background))'
};

// ✅ Use Tailwind classes instead
<div className="bg-background">
```

### State Management
- Simple state: use React Context + useReducer
- Complex state: consider Zustand or Redux Toolkit
- Server state: use TanStack Query

### Testing Framework (Jest + Testing Library)
- Use Jest and React Testing Library
- Test file locations:
  - Components: `components/__tests__/[Name].test.tsx`
  - Hooks: `hooks/__tests__/[name].test.ts`
  - Utils: `lib/__tests__/[name].test.ts`

## Development Checklist

### New Feature Development
- [ ] Follow DRY principle (avoid duplicate code)
- [ ] Follow KISS principle (keep simple and intuitive)
- [ ] Use Tailwind CSS classes
- [ ] Complete TypeScript type definitions
- [ ] Components use functional components and Hooks
- [ ] Responsive design
- [ ] Single responsibility functions, length < 50 lines

### UI Component Development
- [ ] Check Shadcn/ui components first
- [ ] Check existing project components
- [ ] Support dark/light themes
- [ ] Component props have complete TypeScript types
- [ ] Accessibility (a11y) considerations