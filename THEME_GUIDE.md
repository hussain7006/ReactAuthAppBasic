# ELM Theme System

## 🎨 Color Palette (From Logo)

The theme colors are extracted from the ELM logo:

- **Purple** `#8B5CF6` - Primary brand color
- **Blue** `#3B82F6` - Secondary brand color  
- **Orange** `#F97316` - Accent color
- **Navy** `#1E293B` - Text and dark backgrounds

## 📦 How to Use

### Import the theme utilities:

```javascript
import { theme, tw } from '../config/theme';
```

### Using Tailwind Utilities (tw)

The `tw` object provides pre-built Tailwind class strings:

#### Backgrounds
```jsx
<div className={tw.bg.primary}>Primary Purple Background</div>
<div className={tw.bg.secondary}>Secondary Blue Background</div>
<div className={tw.bg.accent}>Orange Accent Background</div>
<div className={tw.bg.navy}>Navy Background</div>
```

#### Text Colors
```jsx
<h1 className={tw.text.primary}>Purple Text</h1>
<p className={tw.text.secondary}>Blue Text</p>
<span className={tw.text.accent}>Orange Text</span>
```

#### Buttons
```jsx
<button className={tw.button.primary}>Primary Button</button>
<button className={tw.button.secondary}>Secondary Button</button>
<button className={tw.button.accent}>Accent Button</button>
<button className={tw.button.outline}>Outline Button</button>
```

#### Gradients
```jsx
<div className={tw.gradient.primary}>Purple to Blue Gradient</div>
<div className={tw.gradient.primaryBr}>Diagonal Gradient</div>
<div className={tw.gradient.light}>Light Background Gradient</div>
<div className={tw.gradient.accent}>Orange to Purple Gradient</div>
```

### Using Raw Theme Values

Access color codes directly:

```javascript
const primaryColor = theme.colors.primary.purple; // #8B5CF6
const navyDark = theme.colors.navy[800]; // #1E293B
```

## 🎯 Examples

### Login Button (Current Implementation)
```jsx
<button className={`w-full ${tw.button.primary} py-3 rounded-lg`}>
  تسجيل الدخول
</button>
```

### Dashboard Header
```jsx
<h1 className={`text-2xl font-bold ${tw.text.primary}`}>
  لوحة التحكم
</h1>
```

### Input with Focus Ring
```jsx
<input 
  className={`px-4 py-3 border ${tw.border.gray} rounded-lg focus:ring-2 focus:ring-[#8B5CF6]`}
/>
```

## 🔧 Customization

To add more theme utilities, edit `src/config/theme.js`:

```javascript
export const tw = {
  // Add custom utilities here
  card: {
    elevated: 'bg-white rounded-xl shadow-lg p-6',
  },
};
```

## 📱 Responsive Design

All theme utilities work with Tailwind's responsive prefixes:

```jsx
<div className={`${tw.bg.primary} md:${tw.bg.secondary}`}>
  Purple on mobile, Blue on desktop
</div>
```

## 🌐 RTL Support

All components use `dir="rtl"` for Arabic text:

```jsx
<div className="..." dir="rtl">
  محتوى عربي
</div>
```
