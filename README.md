# Expo Bottom Tabs + Ecosy Template

A production-ready Expo & React Native boilerplate featuring pre-configured Bottom Tabs navigation, global state management, and an advanced cross-platform styling engine using the `@ecosy` ecosystem.

## 🚀 Features

- 📱 **React Navigation**: Fully configured Bottom Tabs navigation (`@react-navigation/bottom-tabs`) with type-safe routing.
- 🎨 **Ecosy Styled Engine**: Built-in `@ecosy/styled` integration for responsive, variant-driven (CVA-like) styling and seamless Dark/Light mode support.
- 🧠 **Global State Management**: Powered by `@ecosy/store` for robust, high-performance global state without context hell.
- 💅 **Pre-built Components**: Comes with highly scalable base components (`Screen`, `Button`, `TabBar`) built on top of the `@ecosy` variant system.
- 🌈 **22 Built-in Themes**: Access to 22 production-ready HEX palettes (Tailwind v3 standard) right out of the box (e.g. `slate`, `zinc`, `rose`, `emerald`).
- 🛠 **TypeScript**: 100% Type-safe by default.

## 📦 Quick Start

### Installation

Clone this repository and install the dependencies:

```bash
git clone https://github.com/material-atomic/expo-navigation-bottom-tabs.git my-app
cd my-app
yarn install
```

### Running the App

Start the Expo development server:

```bash
# Start the bundler
yarn start

# Or run directly on platforms
yarn ios
yarn android
yarn web
```

## 📁 Project Structure

```text
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── button/         # Variant-driven Button component
│   │   ├── screen/         # Base Screen layout wrapper
│   │   └── tabbar/         # Custom Bottom Tab Bar implementation
│   ├── screens/            # Application screens (Home, Chat, Shop, Profile)
│   ├── main.tsx            # Main application entry & Navigation Router
│   ├── routes.ts           # Route definitions and configuration
│   └── types/              # Global TypeScript declarations
├── App.tsx                 # Expo root component
└── package.json
```

## 📚 Key Concepts

### Dynamic Theming
This template utilizes `@ecosy/styled` for zero-dependency styling. The app automatically listens to the global theme state. You can toggle between Light and Dark mode globally using:

```tsx
import { actions } from "@ecosy/styled/react-native";
import { Button } from "@/components/button";

export function SwitchTheme() {
  return <Button onPress={actions.toggleTheme}>Toggle Theme</Button>;
}
```

### Changing Default Theme
By default, the template uses the `slate` theme. You can easily inject a different theme globally (e.g., `red`, `emerald`) inside your root or `main.tsx`:

```tsx
import { actions } from "@ecosy/styled/react-native";
import red from "@ecosy/styled/theme/red";

// Instantly apply the 'red' theme across the entire application
actions.setThemes(red);
```

### Writing Variant Components
The template includes a `Button` component demonstrating the power of the `@ecosy/styled` variants API.

```tsx
import { Button } from "@/components/button";

// Uses the "primary" variants mapped to the current theme palette
<Button type="primary" size="lg">Submit</Button>
<Button type="outline" size="sm">Cancel</Button>
```

## 🔗 Links

- **Ecosy Ecosystem**: [NPM @ecosy/styled](https://www.npmjs.com/package/@ecosy/styled)
- **Tutorial & Walkthrough**: [BlogCode.vn - Khởi tạo dự án với Bottom Tabs và Ecosy State Management](https://blogcode.vn/blog/expo-khoi-tao-du-an-voi-bottom-tabs-va-ecosy-state-management)

## 📄 License

MIT © Material Atomic
