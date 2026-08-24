# ⚡ Todu Pro - Modern React Native Todo App

A sleek, feature-packed React Native & Expo Todo application designed with a modern dark glassmorphic aesthetic, vibrant gradient accents, interactive animations, and persistent local storage.

---

## ✨ Features

- 🎨 **Modern Cyber Glassmorphic Design**: Tailored dark theme by default with light theme toggle support, glowing gradient badges, and smooth typography.
- 📊 **Productivity Dashboard**: Real-time progress bar tracking completion percentage, active tasks, high priority counts, and dynamic motivational messages.
- 🏷️ **Categorization**: Color-coded category tags with custom vector icons (*Work, Personal, Study, Health, Shopping, Ideas, General*).
- 🔥 **Priority Levels**: Visual tags for High (flame badge), Medium (alert badge), and Low (arrow badge).
- 📅 **Due Dates**: Quick date tagging (*Today, Tomorrow, In 1 Week*) with highlighted tags for tasks due today.
- 🔍 **Instant Search & Filters**: Search task titles and notes in real-time, plus tab filters (*All, Active, Done, High Priority*).
- 🔀 **Smart Sorting**: Sort tasks by *Newest, Oldest, Priority level, or Due Date*.
- 💾 **Persistent Storage**: Automatic state persistence across app reloads using `@react-native-async-storage/async-storage`.
- 📳 **Haptic Feedback**: Tactile responses on mobile devices powered by `expo-haptics`.
- 🌐 **Cross-Platform**: Runs on **iOS**, **Android**, and **Web**.

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
# Start with interactive Expo CLI
npx expo start

# Or directly target a platform:
npm run web      # Open in browser
npm run ios      # Open in iOS Simulator
npm run android  # Open in Android Emulator
```

---

## 📁 Project Structure

```
ToduApp/
├── App.tsx                    # Main app container, state management, and theme provider
├── src/
│   ├── types/
│   │   └── todo.ts            # TypeScript interfaces & types
│   ├── theme/
│   │   └── colors.ts          # Color tokens, themes (Dark & Light), categories, priorities
│   ├── storage/
│   │   └── todoStorage.ts     # AsyncStorage persistence helpers
│   ├── utils/
│   │   └── helpers.ts         # Date formatting, greeting generators, haptic feedback
│   └── components/
│       ├── Header.tsx         # App brand, greeting, theme toggle, search toggle, and add trigger
│       ├── StatsCard.tsx      # Productivity progress card with linear gradient and counters
│       ├── SearchBar.tsx      # Real-time search bar with clear button
│       ├── CategoryPicker.tsx # Category filter chips with badge counts
│       ├── FilterBar.tsx      # Segmented filter controls and sort cycle button
│       ├── TodoItem.tsx       # Individual todo card with checkbox, tags, priority, edit & delete
│       ├── TodoList.tsx       # FlatList container with header and empty state
│       ├── AddTodoModal.tsx   # Modal sheet for creating and editing tasks
│       ├── DeleteConfirmModal.tsx # Safe delete confirmation modal
│       └── EmptyState.tsx     # Contextual empty state illustrations and CTA buttons
└── package.json
```
