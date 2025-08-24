# Frontend Optimization Demo

A comprehensive demonstration of frontend performance optimization techniques using Next.js, React, and TypeScript. This project showcases both poorly optimized and well-optimized implementations to illustrate the impact of different optimization strategies.

## 🚀 Features

- **Performance Comparison**: Side-by-side comparison of heavy vs. optimized implementations
- **Bundle Analysis**: Built-in bundle analyzer to visualize code splitting and bundle sizes
- **Dynamic Imports**: Demonstrates code splitting with Next.js dynamic imports
- **React Optimizations**: useMemo, useCallback, React.memo, and other React optimization techniques
- **Virtual Scrolling**: Efficient rendering of large lists
- **Web Workers**: Offloading heavy computations to prevent UI blocking
- **Tree Shaking**: Optimized imports to reduce bundle size

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx           # Main demo page with dynamic imports
│   ├── heavy/page.tsx     # Performance nightmare example
│   ├── light/page.tsx     # Optimized performance example
│   └── dynamic-page/page.tsx # Dynamic page loading demo
├── components/
│   ├── light/             # Optimized components
│   │   ├── HeavyCalculator.tsx    # Web Worker calculations
│   │   ├── VirtualizedList.tsx    # Virtual scrolling implementation
│   │   └── OptimizedIconWall.tsx  # Tree-shaken icon components
│   ├── HeavyComponent.tsx
│   ├── LazyChart.tsx
│   └── DynamicModal.tsx
```

## 🛠 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd frontend-optimization
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) to view the demo.

## 📊 Bundle Analysis

Analyze your bundle size and composition:

```bash
# Analyze complete bundle
npm run analyze

# Analyze server-side bundle only
npm run analyze:server

# Analyze client-side bundle only
npm run analyze:browser
```

This will generate interactive bundle analyzer reports that open in your browser.

## 🏃‍♂️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run tests with Vitest
- `npm run test:ui` - Run tests with UI
- `npm run test:run` - Run tests once
- `npm run analyze` - Analyze bundle size

## 🎯 Performance Optimization Techniques Demonstrated

### Heavy Page (`/heavy`) - What NOT to do:

❌ **Bundle Size Issues:**

- Imports entire Lucide React icon library
- Massive data arrays loaded upfront
- No code splitting or lazy loading

❌ **Runtime Performance Issues:**

- Unnecessary re-renders every second
- Heavy calculations on main thread
- No virtualization for large lists
- Inefficient DOM manipulation

### Light Page (`/light`) - Optimized Implementation:

✅ **Bundle Size Optimizations:**

- Tree-shaking friendly imports (individual icons)
- Dynamic imports for heavy components
- Code splitting at route level
- Lazy loading of non-critical features

✅ **Runtime Performance Optimizations:**

- `React.memo` to prevent unnecessary re-renders
- `useMemo` for expensive calculations
- `useCallback` for stable function references
- Web Workers for heavy computations
- Virtual scrolling for large datasets
- Efficient state management

## 🔧 Key Technologies

- **Next.js 15** - React framework with App Router
- **React 19** - Latest React features
- **TypeScript** - Type safety
- **Lucide React** - Icon library
- **@next/bundle-analyzer** - Bundle analysis
- **Vitest** - Testing framework

## 📈 Performance Metrics to Observe

When comparing Heavy vs Light pages, observe:

1. **Bundle Size**: Check Network tab for JavaScript bundle sizes
2. **Load Time**: Time to interactive and first contentful paint
3. **Memory Usage**: Browser memory consumption
4. **CPU Usage**: Main thread blocking and frame rates
5. **User Experience**: Smooth scrolling and responsive interactions

## 🧪 Testing

Run the test suite:

```bash
npm run test
```

Run tests with UI:

```bash
npm run test:ui
```
