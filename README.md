# SlakS

A modern, dark-themed chat workspace. React + TypeScript + Tailwind CSS, backed by Firebase Authentication and Firestore.

## Stack

- React 18 + TypeScript
- Tailwind CSS
- React Router
- Firebase (Authentication + Firestore)
- Vite

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Firebase

1. Create a project at [console.firebase.google.com](https://console.firebase.google.com).
2. Enable **Authentication → Sign-in method → Email/Password**.
3. Create a **Firestore Database** (start in production mode).
4. In Project Settings → General, add a Web App and copy the config values.
5. Copy `.env.example` to `.env` and fill in your Firebase config:

```bash
cp .env.example .env
```

### 3. Deploy Firestore rules and indexes

```bash
npm install -g firebase-tools   # if not already installed
firebase login
firebase use --add              # select your Firebase project
firebase deploy --only firestore
```

### 4. Run locally

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

## Build & deploy to Firebase Hosting

```bash
npm run build
firebase deploy --only hosting
```

## Project structure

```
src/
  components/
    auth/        # Route guards and auth layout
    chat/        # Chat list, thread, message bubble, composer
    layout/      # Sidebar, dashboard shell, landing sections
    settings/    # Settings form sections
    ui/          # Shared primitives (Button, Input, Card, icons, etc.)
  contexts/      # AuthContext (Firebase Auth state)
  hooks/         # Firestore data hooks (useChats, useChatMessages) + form validation
  lib/           # Firebase init, Firestore read/write services, utilities
  pages/         # Landing, Login, SignUp, and dashboard/ (Home, Chat, Settings)
  types/         # Shared TypeScript interfaces
```

## Firestore data model

```
users/{uid}
  displayName, email, photoURL, createdAt

chats/{chatId}
  title, ownerId, lastMessage, createdAt, updatedAt

chats/{chatId}/messages/{messageId}
  chatId, senderId, senderName, text, createdAt
```

Access is restricted via `firestore.rules` so a user can only read and write their own profile, chats, and messages.
