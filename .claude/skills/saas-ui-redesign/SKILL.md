---
name: saas-ui-redesign
description: Redesign Vue 3 applications with modern SaaS-style UI featuring vertical sidebar navigation, consistent spacing, and professional polish. Use when transforming top-nav layouts to sidebar layouts.
---

# SaaS UI Redesign Skill

This skill transforms Vue 3 applications from traditional top navigation bars to modern SaaS-style interfaces with vertical sidebar navigation, improved spacing, and professional polish.

## When to Use This Skill

Use this skill when:
- Converting a top navigation bar to a vertical sidebar
- Modernizing a Vue 3 application's UI
- Creating a SaaS-style dashboard interface
- Improving visual hierarchy and spacing
- Adding professional polish to an existing app

## What This Skill Changes

### Before
- Horizontal navigation bar at the top
- Navigation tabs/links in a row
- Content directly below navigation
- FilterBar (if present) sticky below top nav

### After
- Vertical sidebar navigation on the left (260px width)
- Icon + text navigation links
- Active state highlighting
- Content area on the right with proper spacing
- FilterBar integrated into main content area
- Smooth transitions and hover states
- Professional SaaS aesthetic

## Architecture Overview

### Layout Structure

```
┌─────────────┬─────────────────────────────────────────┐
│             │  FilterBar (sticky)                     │
│             ├─────────────────────────────────────────┤
│             │                                         │
│   Sidebar   │                                         │
│   (260px)   │         Main Content Area               │
│             │         (flexible width)                │
│             │                                         │
│             │                                         │
│             │                                         │
└─────────────┴─────────────────────────────────────────┘
```

### CSS Grid Layout
- Parent: `display: grid`
- Columns: `grid-template-columns: 260px 1fr`
- Sidebar: Fixed 260px width
- Main: Flexible `1fr` takes remaining space

## Step-by-Step Redesign Process

### Step 1: Analyze Current Structure

**Read and understand:**
1. Read `App.vue` to see current layout
2. Identify all navigation items (router-links)
3. Note where FilterBar is positioned
4. Check for profile menu, language switcher, or other top-nav components
5. Review current routing structure

**Questions to answer:**
- How many navigation items exist?
- What are the route paths?
- Are there any special components in the top nav?
- Is there a FilterBar component?

### Step 2: Create Sidebar Component

**File:** `client/src/components/Sidebar.vue`

**Complete Sidebar Component Code:**

```vue
<template>
  <aside class="sidebar">
    <!-- Logo/Brand Section -->
    <div class="sidebar-header">
      <div class="sidebar-logo">
        <h1 class="logo-text">{{ t('nav.companyName') }}</h1>
        <p class="logo-subtitle">{{ t('nav.subtitle') }}</p>
      </div>
    </div>

    <!-- Navigation Links -->
    <nav class="sidebar-nav">
      <router-link
        to="/"
        class="nav-item"
        :class="{ active: $route.path === '/' }"
      >
        <svg class="nav-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
        <span class="nav-text">{{ t('nav.overview') }}</span>
      </router-link>

      <router-link
        to="/inventory"
        class="nav-item"
        :class="{ active: $route.path === '/inventory' }"
      >
        <svg class="nav-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
        <span class="nav-text">{{ t('nav.inventory') }}</span>
      </router-link>

      <router-link
        to="/orders"
        class="nav-item"
        :class="{ active: $route.path === '/orders' }"
      >
        <svg class="nav-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        <span class="nav-text">{{ t('nav.orders') }}</span>
      </router-link>

      <router-link
        to="/spending"
        class="nav-item"
        :class="{ active: $route.path === '/spending' }"
      >
        <svg class="nav-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span class="nav-text">{{ t('nav.finance') }}</span>
      </router-link>

      <router-link
        to="/demand"
        class="nav-item"
        :class="{ active: $route.path === '/demand' }"
      >
        <svg class="nav-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
        <span class="nav-text">{{ t('nav.demandForecast') }}</span>
      </router-link>

      <router-link
        to="/reports"
        class="nav-item"
        :class="{ active: $route.path === '/reports' }"
      >
        <svg class="nav-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <span class="nav-text">Reports</span>
      </router-link>
    </nav>

    <!-- Bottom Section -->
    <div class="sidebar-footer">
      <LanguageSwitcher />
      <ProfileMenu
        @show-profile-details="$emit('show-profile-details')"
        @show-tasks="$emit('show-tasks')"
      />
    </div>
  </aside>
</template>

<script>
import { useI18n } from '../composables/useI18n'
import LanguageSwitcher from './LanguageSwitcher.vue'
import ProfileMenu from './ProfileMenu.vue'

export default {
  name: 'Sidebar',
  components: {
    LanguageSwitcher,
    ProfileMenu
  },
  emits: ['show-profile-details', 'show-tasks'],
  setup() {
    const { t } = useI18n()
    return { t }
  }
}
</script>

<style scoped>
.sidebar {
  width: 260px;
  background: #ffffff;
  border-right: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  height: 100vh;
  position: sticky;
  top: 0;
}

.sidebar-header {
  padding: 1.5rem 1.25rem;
  border-bottom: 1px solid #e2e8f0;
}

.sidebar-logo {
  display: flex;
  flex-direction: column;
}

.logo-text {
  font-size: 1.25rem;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: -0.025em;
  margin: 0;
}

.logo-subtitle {
  font-size: 0.75rem;
  color: #64748b;
  margin: 0.25rem 0 0 0;
}

.sidebar-nav {
  flex: 1;
  padding: 1rem 0.75rem;
  overflow-y: auto;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  color: #64748b;
  text-decoration: none;
  border-radius: 8px;
  margin-bottom: 0.25rem;
  transition: all 0.2s ease;
  font-weight: 500;
  font-size: 0.938rem;
}

.nav-item:hover {
  background: #f8fafc;
  color: #0f172a;
}

.nav-item.active {
  background: #eff6ff;
  color: #2563eb;
}

.nav-icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.nav-text {
  flex: 1;
}

.sidebar-footer {
  padding: 1rem 1.25rem;
  border-top: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

/* Scrollbar styling */
.sidebar-nav::-webkit-scrollbar {
  width: 6px;
}

.sidebar-nav::-webkit-scrollbar-track {
  background: transparent;
}

.sidebar-nav::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 3px;
}

.sidebar-nav::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>
```

### Step 3: Redesign App.vue

**Updated App.vue Template:**

Replace the entire `<template>` section with:

```vue
<template>
  <div class="app">
    <Sidebar
      @show-profile-details="showProfileDetails = true"
      @show-tasks="showTasks = true"
    />

    <div class="main-wrapper">
      <FilterBar />
      <main class="main-content">
        <router-view />
      </main>
    </div>

    <ProfileDetailsModal
      :is-open="showProfileDetails"
      @close="showProfileDetails = false"
    />

    <TasksModal
      :is-open="showTasks"
      :tasks="tasks"
      @close="showTasks = false"
      @add-task="addTask"
      @delete-task="deleteTask"
      @toggle-task="toggleTask"
    />
  </div>
</template>
```

**Updated App.vue Script:**

Update imports to include Sidebar:

```vue
<script>
import { ref, onMounted, computed } from 'vue'
import { api } from './api'
import { useAuth } from './composables/useAuth'
import Sidebar from './components/Sidebar.vue'
import FilterBar from './components/FilterBar.vue'
import ProfileDetailsModal from './components/ProfileDetailsModal.vue'
import TasksModal from './components/TasksModal.vue'

export default {
  name: 'App',
  components: {
    Sidebar,
    FilterBar,
    ProfileDetailsModal,
    TasksModal
  },
  setup() {
    // ... rest of setup remains the same
  }
}
</script>
```

**Updated App.vue Global Styles:**

Replace the `<style>` section with:

```vue
<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  background: #f8fafc;
  color: #1e293b;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.app {
  display: grid;
  grid-template-columns: 260px 1fr;
  min-height: 100vh;
}

.main-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  overflow-x: hidden;
}

.main-content {
  flex: 1;
  padding: 2rem;
  max-width: 1600px;
  width: 100%;
}

.page-header {
  margin-bottom: 1.5rem;
}

.page-header h2 {
  font-size: 1.875rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 0.375rem;
  letter-spacing: -0.025em;
}

.page-header p {
  color: #64748b;
  font-size: 0.938rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.25rem;
  margin-bottom: 1.5rem;
}

.stat-card {
  background: white;
  padding: 1.25rem;
  border-radius: 10px;
  border: 1px solid #e2e8f0;
  transition: all 0.2s ease;
}

.stat-card:hover {
  border-color: #cbd5e1;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}

.stat-label {
  color: #64748b;
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 0.625rem;
}

.stat-value {
  font-size: 2.25rem;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: -0.025em;
}

.stat-card.warning .stat-value {
  color: #ea580c;
}

.stat-card.success .stat-value {
  color: #059669;
}

.stat-card.danger .stat-value {
  color: #dc2626;
}

.stat-card.info .stat-value {
  color: #2563eb;
}

.card {
  background: white;
  border-radius: 10px;
  padding: 1.25rem;
  border: 1px solid #e2e8f0;
  margin-bottom: 1.25rem;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  padding-bottom: 0.875rem;
  border-bottom: 1px solid #e2e8f0;
}

.card-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: -0.025em;
}

.table-container {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background: #f8fafc;
  border-top: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
}

th {
  text-align: left;
  padding: 0.5rem 0.75rem;
  font-weight: 600;
  color: #475569;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

td {
  padding: 0.5rem 0.75rem;
  border-top: 1px solid #f1f5f9;
  color: #334155;
  font-size: 0.875rem;
}

tbody tr {
  transition: background-color 0.15s ease;
}

tbody tr:hover {
  background: #f8fafc;
}

.badge {
  display: inline-block;
  padding: 0.313rem 0.75rem;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.025em;
}

.badge.success {
  background: #d1fae5;
  color: #065f46;
}

.badge.warning {
  background: #fed7aa;
  color: #92400e;
}

.badge.danger {
  background: #fecaca;
  color: #991b1b;
}

.badge.info {
  background: #dbeafe;
  color: #1e40af;
}

.badge.increasing {
  background: #d1fae5;
  color: #065f46;
}

.badge.decreasing {
  background: #fecaca;
  color: #991b1b;
}

.badge.stable {
  background: #e0e7ff;
  color: #3730a3;
}

.badge.high {
  background: #fecaca;
  color: #991b1b;
}

.badge.medium {
  background: #fed7aa;
  color: #92400e;
}

.badge.low {
  background: #dbeafe;
  color: #1e40af;
}

.loading {
  text-align: center;
  padding: 3rem;
  color: #64748b;
  font-size: 0.938rem;
}

.error {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #991b1b;
  padding: 1rem;
  border-radius: 8px;
  margin: 1rem 0;
  font-size: 0.938rem;
}

/* Responsive Design */
@media (max-width: 768px) {
  .app {
    grid-template-columns: 1fr;
  }

  .sidebar {
    position: fixed;
    z-index: 1000;
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }

  .sidebar.mobile-open {
    transform: translateX(0);
  }

  .main-content {
    padding: 1rem;
  }
}
</style>
```

### Step 4: Update FilterBar Component

**FilterBar.vue Changes:**

Update the scoped styles to remove top positioning:

```vue
<style scoped>
.filters-bar {
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  padding: 0.75rem 2rem;
  position: sticky;
  top: 0;
  z-index: 90;
}

.filters-container {
  display: flex;
  align-items: center;
  gap: 1rem;
}

/* ... rest of styles remain the same ... */
</style>
```

**Key change:** Remove `top: 70px` and change padding to include horizontal padding.

## Design System Specifications

### Spacing
- Sidebar width: `260px`
- Main content padding: `2rem`
- Card gaps: `1.25rem`
- Section spacing: `1.5rem`
- Internal card padding: `1.25rem`

### Colors
- **Background:** `#f8fafc` (light gray)
- **Sidebar bg:** `#ffffff` (white)
- **Border:** `#e2e8f0` (gray-200)
- **Text primary:** `#0f172a` (slate-900)
- **Text secondary:** `#64748b` (slate-500)
- **Active bg:** `#eff6ff` (blue-50)
- **Active text:** `#2563eb` (blue-600)
- **Hover bg:** `#f8fafc` (gray-50)

### Border Radius
- Cards: `10px`
- Buttons/Inputs: `6px`
- Nav items: `8px`
- Badges: `6px`

### Transitions
- Standard: `all 0.2s ease`
- Hover effects: `0.15s ease`
- Mobile sidebar: `0.3s ease`

### Typography
- Font family: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif`
- Logo: `1.25rem`, weight `700`
- Nav items: `0.938rem`, weight `500`
- Page headers: `1.875rem`, weight `700`
- Card titles: `1.125rem`, weight `700`

## Icon SVG Library

### Dashboard / Home
```html
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
</svg>
```

### Inventory / Package
```html
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
</svg>
```

### Orders / Shopping Cart
```html
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
</svg>
```

### Finance / Currency
```html
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
</svg>
```

### Demand / Chart Line
```html
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
</svg>
```

### Reports / Document
```html
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
</svg>
```

### Settings / Cog
```html
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
</svg>
```

### User / Profile
```html
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
</svg>
```

## Common Pitfalls & Solutions

### Issue 1: Sidebar Overlaps Content
**Symptom:** Content appears behind or overlapping sidebar.

**Cause:** Using `position: absolute` or `float` for layout.

**Solution:** Use CSS Grid:
```css
.app {
  display: grid;
  grid-template-columns: 260px 1fr;
}
```

### Issue 2: Active State Doesn't Update
**Symptom:** Navigation item stays highlighted when navigating away.

**Cause:** Not using Vue Router's reactive `$route.path`.

**Solution:** Use dynamic class binding:
```vue
<router-link
  to="/inventory"
  :class="{ active: $route.path === '/inventory' }"
>
```

### Issue 3: FilterBar Position Broken
**Symptom:** FilterBar floats incorrectly or overlaps content.

**Cause:** Old `top: 70px` positioning from top-nav layout.

**Solution:** Update FilterBar styles:
```css
.filters-bar {
  position: sticky;
  top: 0;  /* Remove any fixed pixel values */
  z-index: 90;
}
```

### Issue 4: Icons Misaligned with Text
**Symptom:** Icons and text don't line up vertically.

**Cause:** Not using flexbox with proper alignment.

**Solution:** Use flexbox on nav-item:
```css
.nav-item {
  display: flex;
  align-items: center;  /* Vertical centering */
  gap: 0.75rem;
}
```

### Issue 5: Sidebar Too Tall on Mobile
**Symptom:** Sidebar causes vertical scrolling issues.

**Cause:** Fixed `height: 100vh` doesn't account for mobile browser chrome.

**Solution:** Use `min-height` and allow scrolling:
```css
.sidebar {
  height: 100vh;
  overflow-y: auto;
}
```

### Issue 6: Profile Menu Not Working
**Symptom:** Profile menu clicks don't trigger modals.

**Cause:** Events not properly emitted from Sidebar to App.

**Solution:** Ensure proper event chain:
```vue
<!-- Sidebar.vue -->
<ProfileMenu
  @show-profile-details="$emit('show-profile-details')"
  @show-tasks="$emit('show-tasks')"
/>

<!-- App.vue -->
<Sidebar
  @show-profile-details="showProfileDetails = true"
  @show-tasks="showTasks = true"
/>
```

## Testing Checklist

### Functional Tests
- [ ] All navigation links work correctly
- [ ] Active state highlights current page
- [ ] FilterBar appears and filters work
- [ ] Profile menu opens correctly
- [ ] Language switcher functions
- [ ] Tasks modal opens and works
- [ ] All existing modals still function
- [ ] Router navigation preserves state

### Visual Tests
- [ ] Sidebar is 260px wide
- [ ] Content doesn't overlap sidebar
- [ ] Active states have blue highlight
- [ ] Hover states show gray background
- [ ] Icons align with text
- [ ] Logo and subtitle visible
- [ ] Smooth transitions on hover/active
- [ ] Cards have proper spacing
- [ ] FilterBar sticky behavior works

### Responsive Tests
- [ ] Layout works at 1920px width
- [ ] Layout works at 1440px width
- [ ] Layout works at 1024px width
- [ ] Mobile layout functional (if implemented)
- [ ] No horizontal scrollbar
- [ ] Content readable at all sizes

### Browser Tests
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari
- [ ] Mobile Safari (iOS)
- [ ] Mobile Chrome (Android)

## Best Practices

### 1. Use Semantic HTML
```html
<aside>  <!-- For sidebar -->
<nav>    <!-- For navigation -->
<main>   <!-- For main content -->
```

### 2. Keep Styles Scoped
Use `<style scoped>` in components to prevent style leakage:
```vue
<style scoped>
.sidebar { ... }
</style>
```

### 3. Use CSS Grid for Layout
Grid is ideal for sidebar layouts:
```css
.app {
  display: grid;
  grid-template-columns: 260px 1fr;
}
```

### 4. Flexbox for Component Alignment
Use flexbox within components:
```css
.nav-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
```

### 5. Consistent Spacing
Define spacing in comments or CSS variables:
```css
/* Spacing scale: 0.25rem, 0.5rem, 0.75rem, 1rem, 1.25rem, 1.5rem, 2rem */
```

### 6. Smooth Transitions
Always include transitions for interactive elements:
```css
transition: all 0.2s ease;
```

### 7. Accessible Navigation
Add ARIA labels where needed:
```html
<nav aria-label="Main navigation">
```

### 8. Maintain Color Scheme
Stick to the existing palette:
- Primary: `#2563eb` (blue-600)
- Text: `#0f172a` (slate-900)
- Secondary: `#64748b` (slate-500)
- Border: `#e2e8f0` (gray-200)

### 9. Preserve Existing Logic
Don't modify:
- Router configuration
- Composables (useFilters, useI18n, useAuth)
- API calls
- Business logic
- Data structures

### 10. Test Thoroughly
Test after each major change:
1. After creating Sidebar component
2. After updating App.vue layout
3. After updating FilterBar
4. After adding responsive styles

## Agent Delegation Strategy

### When to Use vue-expert Agent

**Use the `vue-expert` agent for:**

1. **Creating Sidebar Component**
   ```
   Use vue-expert agent to create client/src/components/Sidebar.vue
   based on the template provided in the saas-ui-redesign skill.
   ```

2. **Modifying App.vue**
   ```
   Use vue-expert agent to redesign App.vue layout from top-nav
   to sidebar layout following saas-ui-redesign skill guidelines.
   ```

3. **Complex Vue 3 Issues**
   - Reactivity problems
   - Composition API usage
   - Component communication
   - State management

### What to Tell the Agent

**Provide context:**
- "We're converting from top navigation to sidebar navigation"
- "Follow the saas-ui-redesign skill instructions"
- "Preserve all existing functionality"
- "Maintain current composables and routing"

**Be specific:**
- "Create Sidebar.vue with all 6 navigation items"
- "Use the Composition API pattern shown in the skill"
- "Include all SVG icons from the skill"
- "Emit events for profile menu and tasks"

**Request validation:**
- "After changes, verify all routes still work"
- "Check that FilterBar appears correctly"
- "Ensure no console errors"
- "Test active states update properly"

## Implementation Workflow

### Full Process (Recommended Order)

1. **Read Current Structure**
   - Use `Read` tool on App.vue
   - Identify all navigation items
   - Note FilterBar location
   - Check for other top-nav components

2. **Create Sidebar Component**
   - Use template from this skill
   - Adapt navigation items to match app
   - Include all necessary icons
   - Wire up event emissions

3. **Update App.vue Template**
   - Replace top-nav structure with sidebar
   - Wrap content in main-wrapper
   - Move FilterBar inside main-wrapper
   - Keep modals at app level

4. **Update App.vue Styles**
   - Change to CSS Grid layout
   - Remove old top-nav styles
   - Update main-content padding
   - Add responsive breakpoints

5. **Update FilterBar Styles**
   - Remove top: 70px positioning
   - Adjust padding as needed
   - Verify sticky behavior

6. **Test Navigation**
   - Start dev server
   - Click each nav item
   - Verify active states
   - Check all routes work

7. **Test FilterBar**
   - Select different filters
   - Verify data updates
   - Check sticky scrolling
   - Test reset button

8. **Test Modals**
   - Open profile details
   - Open tasks modal
   - Verify they still work
   - Check z-index layering

9. **Test Responsive**
   - Resize browser window
   - Check mobile breakpoint
   - Verify no layout breaks
   - Test hamburger menu (if added)

10. **Final Polish**
    - Check all transitions smooth
    - Verify hover states
    - Confirm consistent spacing
    - Review console for errors

## Additional Navigation Items

If your app has different or additional routes:

### Adding a New Nav Item

1. **Add to Sidebar.vue:**
```vue
<router-link
  to="/your-route"
  class="nav-item"
  :class="{ active: $route.path === '/your-route' }"
>
  <svg class="nav-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <!-- Your icon SVG path -->
  </svg>
  <span class="nav-text">Your Page Name</span>
</router-link>
```

2. **Choose Appropriate Icon:**
- Find icon at [Heroicons](https://heroicons.com)
- Copy SVG code
- Use `stroke-width="2"` for consistency

### Removing a Nav Item

Simply delete the entire `<router-link>` block for that item.

### Grouping Nav Items

Add section headers:
```vue
<div class="nav-section">
  <div class="nav-section-title">Section Name</div>
  <!-- Nav items here -->
</div>
```

Style:
```css
.nav-section {
  margin: 1rem 0;
}

.nav-section-title {
  font-size: 0.75rem;
  font-weight: 600;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.5rem 1rem;
  margin-bottom: 0.25rem;
}
```

## Responsive Design Implementation

### Mobile Sidebar Toggle

**Add to App.vue:**

1. **Add mobile menu button:**
```vue
<template>
  <div class="app" :class="{ 'sidebar-open': sidebarOpen }">
    <button class="mobile-menu-btn" @click="sidebarOpen = !sidebarOpen">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>

    <Sidebar
      :class="{ 'mobile-open': sidebarOpen }"
      @show-profile-details="showProfileDetails = true"
      @show-tasks="showTasks = true"
      @navigate="sidebarOpen = false"
    />

    <!-- ... rest of template ... -->
  </div>
</template>
```

2. **Add to script setup:**
```javascript
const sidebarOpen = ref(false)
```

3. **Add mobile styles:**
```css
@media (max-width: 768px) {
  .mobile-menu-btn {
    position: fixed;
    top: 1rem;
    left: 1rem;
    z-index: 1001;
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 0.5rem;
    cursor: pointer;
  }

  .mobile-menu-btn svg {
    width: 24px;
    height: 24px;
    color: #0f172a;
  }

  .sidebar {
    position: fixed;
    z-index: 1000;
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }

  .sidebar.mobile-open {
    transform: translateX(0);
  }

  .app.sidebar-open::after {
    content: '';
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 999;
  }
}
```

## Customization Options

### Adjust Sidebar Width

Change from 260px to your preferred width:

```css
/* App.vue */
.app {
  grid-template-columns: 280px 1fr;  /* Change both */
}

/* Sidebar.vue */
.sidebar {
  width: 280px;  /* Match the grid column width */
}
```

### Change Active Color

Replace blue (`#2563eb`) with your brand color:

```css
.nav-item.active {
  background: #eff6ff;  /* Light version of your color */
  color: #2563eb;      /* Your brand color */
}
```

### Adjust Spacing

Modify padding/margins throughout:

```css
.main-content {
  padding: 2rem;  /* Change to 1.5rem or 3rem */
}

.card {
  padding: 1.25rem;  /* Adjust card internal spacing */
}
```

## Success Criteria

After implementing this redesign, you should have:

✅ **Layout:**
- Vertical sidebar on the left (260px)
- Main content area taking remaining space
- Proper grid-based layout

✅ **Navigation:**
- All nav items with icons
- Active state highlighting
- Smooth hover transitions
- Router integration working

✅ **Functionality:**
- All routes still work
- FilterBar functioning
- Modals still open/close
- No broken features

✅ **Visual Design:**
- Consistent spacing
- Professional polish
- Smooth transitions
- Modern SaaS aesthetic

✅ **Responsive:**
- Works at common desktop widths
- Mobile-friendly (if implemented)
- No layout breaks

✅ **Code Quality:**
- Uses Vue 3 Composition API
- Scoped styles where appropriate
- Semantic HTML
- No console errors

## Quick Reference

### Key Files Modified
1. `client/src/components/Sidebar.vue` (new)
2. `client/src/App.vue` (layout update)
3. `client/src/components/FilterBar.vue` (positioning update)

### Key CSS Properties
- Layout: `display: grid` + `grid-template-columns: 260px 1fr`
- Sidebar: `width: 260px`, `position: sticky`, `top: 0`
- Active state: `background: #eff6ff`, `color: #2563eb`
- Transitions: `transition: all 0.2s ease`

### Key Vue Patterns
- Router active: `:class="{ active: $route.path === '/path' }"`
- Event emission: `@click="$emit('event-name')"`
- Composition API: `const { t } = useI18n()`

### Commands
- Start dev: `npm run dev`
- Build: `npm run build`
- Test: Open http://localhost:3000

## Troubleshooting

### Nothing Renders
1. Check console for errors
2. Verify Sidebar component is imported
3. Check App.vue component registration
4. Verify all closing tags

### Sidebar Not Showing
1. Check CSS Grid syntax
2. Verify sidebar width isn't 0
3. Check z-index conflicts
4. Verify no `display: none` applied

### Active State Not Working
1. Check router-link `to` paths match `$route.path`
2. Verify `:class` binding syntax
3. Check .active styles are defined
4. Ensure Vue Router is working

### FilterBar Broken
1. Check it's inside main-wrapper
2. Verify sticky positioning
3. Check z-index value
4. Ensure parent has proper overflow

### Icons Not Showing
1. Verify SVG `viewBox` attribute
2. Check `currentColor` in stroke/fill
3. Verify icon size CSS
4. Check SVG isn't hidden

## Next Steps After Redesign

Once the sidebar redesign is complete:

1. **Add Mobile Menu** (if not done)
   - Hamburger button
   - Overlay backdrop
   - Slide-in animation

2. **Add Breadcrumbs**
   - Show current location
   - Aid navigation
   - Improve UX

3. **Add Search**
   - Global search in sidebar
   - Search across pages
   - Keyboard shortcut

4. **Add Notifications**
   - Bell icon in sidebar footer
   - Notification badge
   - Dropdown panel

5. **Add Themes**
   - Dark mode toggle
   - Multiple color schemes
   - User preference storage

6. **Performance Optimization**
   - Lazy load routes
   - Code splitting
   - Optimize bundle size

## Resources

- [Vue 3 Documentation](https://vuejs.org/)
- [Vue Router Documentation](https://router.vuejs.org/)
- [Heroicons](https://heroicons.com) - Icon library
- [Tailwind Color Palette](https://tailwindcss.com/docs/customizing-colors) - For color inspiration

## Support

If you encounter issues not covered here:

1. Check Vue DevTools for component state
2. Inspect browser console for errors
3. Verify browser compatibility
4. Test in incognito mode (rule out extensions)
5. Clear browser cache and restart dev server

---

**Remember:** The goal is a modern, professional SaaS interface that's clean, functional, and user-friendly. Take time to test thoroughly and ensure all existing features continue to work after the redesign.
