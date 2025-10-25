# Gather - Project Structure

```
gather/
│
├── 📄 README.md                    # Main documentation
├── 📄 FEATURES.md                  # Complete feature list
├── 📄 DEPLOYMENT.md                # Deployment guide
├── 📄 QUICKSTART.md                # Quick start guide
├── 📄 IMPLEMENTATION_SUMMARY.md    # Implementation details
├── 📄 CHECKLIST.md                 # Feature checklist
├── 📄 PROJECT_STRUCTURE.md         # This file
├── 📄 .gitignore                   # Git ignore rules
├── 📄 package.json                 # Root package config
│
├── 📁 client/                      # React Frontend
│   ├── 📄 package.json
│   ├── 📄 tsconfig.json
│   ├── 📄 vite.config.ts
│   ├── 📄 index.html
│   ├── 📄 .env.example
│   │
│   └── 📁 src/
│       ├── 📄 main.tsx             # App entry point
│       ├── 📄 App.tsx              # Main app component
│       ├── 📄 index.css            # Global styles + CSS variables
│       │
│       ├── 📁 pages/               # Page Components
│       │   ├── 📄 Login.tsx        # Login/Register page
│       │   ├── 📄 Login.css
│       │   ├── 📄 Home.tsx         # Dashboard
│       │   ├── 📄 Home.css
│       │   ├── 📄 CreateRoom.tsx   # Room creation flow
│       │   ├── 📄 CreateRoom.css
│       │   ├── 📄 Room.tsx         # Room container
│       │   └── 📄 Room.css
│       │
│       ├── 📁 components/          # Reusable Components
│       │   │
│       │   ├── 🎮 Fun Mode Components
│       │   ├── 📄 FunModeRoom.tsx
│       │   ├── 📄 FunModeRoom.css
│       │   ├── 📄 MiniGames.tsx    # ✨ NEW: Trivia games
│       │   ├── 📄 MiniGames.css
│       │   ├── 📄 MediaSync.tsx    # YouTube/Music sync
│       │   ├── 📄 MediaSync.css
│       │   ├── 📄 MusicSearch.tsx  # ✨ NEW: iTunes search
│       │   └── 📄 MusicSearch.css
│       │   │
│       │   ├── 📚 Study Mode Components
│       │   ├── 📄 StudyModeRoom.tsx
│       │   ├── 📄 StudyModeRoom.css
│       │   ├── 📄 AIAssistant.tsx  # ✨ ENHANCED: File upload + RAG
│       │   ├── 📄 AIAssistant.css
│       │   ├── 📄 Whiteboard.tsx
│       │   └── 📄 Whiteboard.css
│       │   │
│       │   ├── 🔄 Shared Components
│       │   ├── 📄 Chat.tsx
│       │   ├── 📄 Chat.css
│       │   ├── 📄 VideoGrid.tsx
│       │   ├── 📄 VideoGrid.css
│       │   ├── 📄 EmojiReactions.tsx  # ✨ NEW: Floating emojis
│       │   └── 📄 EmojiReactions.css
│       │
│       ├── 📁 hooks/               # Custom React Hooks
│       │   ├── 📄 useSocket.ts     # Socket.io hook
│       │   └── 📄 useScreenShare.ts # ✨ NEW: Screen sharing
│       │
│       └── 📁 store/               # Zustand State Management
│           ├── 📄 authStore.ts     # Authentication state
│           ├── 📄 roomStore.ts     # Room state
│           └── 📄 themeStore.ts    # ✨ NEW: Theme state
│
├── 📁 server/                      # Node.js Backend
│   ├── 📄 package.json
│   ├── 📄 tsconfig.json
│   ├── 📄 .env.example
│   │
│   ├── 📁 uploads/                 # ✨ NEW: Temporary file storage
│   │   └── 📄 .gitkeep
│   │
│   └── 📁 src/
│       ├── 📄 index.ts             # Server entry point
│       │
│       ├── 📁 config/              # Configuration
│       │   └── 📄 database.ts      # MongoDB connection
│       │
│       ├── 📁 models/              # MongoDB Models
│       │   ├── 📄 User.ts          # User schema
│       │   ├── 📄 Room.ts          # Room schema
│       │   └── 📄 Message.ts       # Message schema
│       │
│       ├── 📁 routes/              # API Routes
│       │   ├── 📄 auth.ts          # Auth endpoints
│       │   ├── 📄 rooms.ts         # Room endpoints
│       │   └── 📄 ai.ts            # ✨ ENHANCED: AI + file upload
│       │
│       ├── 📁 middleware/          # Express Middleware
│       │   └── 📄 auth.ts          # JWT authentication
│       │
│       └── 📁 socket/              # Socket.io Handlers
│           └── 📄 index.ts         # ✨ ENHANCED: All real-time events
│
└── 📁 shared/                      # Shared Code
    ├── 📄 package.json
    ├── 📄 index.ts
    ├── 📄 types.ts                 # ✨ ENHANCED: New types
    └── 📄 constants.ts             # ✨ ENHANCED: New events
```

## 🎯 Key Directories Explained

### `/client/src/pages/`
Main application pages that users navigate to:
- **Login**: Authentication page
- **Home**: Dashboard with room options
- **CreateRoom**: Room creation wizard
- **Room**: Container that loads Fun/Study mode

### `/client/src/components/`
Reusable UI components organized by feature:
- **Fun Mode**: Gaming, music, entertainment features
- **Study Mode**: AI, whiteboard, educational tools
- **Shared**: Components used in both modes

### `/client/src/hooks/`
Custom React hooks for reusable logic:
- **useSocket**: Socket.io connection management
- **useScreenShare**: Screen sharing functionality

### `/client/src/store/`
Zustand stores for global state:
- **authStore**: User authentication state
- **roomStore**: Current room and messages
- **themeStore**: Dark/light mode preference

### `/server/src/routes/`
Express API endpoints:
- **auth**: Login, register, verify
- **rooms**: Create, join, get room info
- **ai**: Process AI requests, upload files

### `/server/src/socket/`
Socket.io event handlers for real-time features:
- Chat messages
- Video signaling
- Screen sharing
- Emoji reactions
- Game state
- Media sync

### `/shared/`
Code shared between client and server:
- **types**: TypeScript interfaces
- **constants**: Socket events, API routes

## 📊 File Count Summary

| Category | Count |
|----------|-------|
| React Components | 15 |
| CSS Files | 15 |
| TypeScript Files | 25+ |
| Documentation | 7 |
| Configuration | 8 |
| **Total Files** | **70+** |

## 🎨 Component Hierarchy

```
App
├── Login
├── Home
│   └── ThemeToggle
├── CreateRoom
│   ├── ModeSelector
│   └── RoomTypeSelector
└── Room
    ├── FunModeRoom
    │   ├── VideoGrid
    │   ├── Chat
    │   ├── MediaSync
    │   │   └── MusicSearch
    │   ├── MiniGames
    │   └── EmojiReactions
    └── StudyModeRoom
        ├── VideoGrid
        ├── Chat
        ├── AIAssistant
        ├── Whiteboard
        └── EmojiReactions
```

## 🔄 Data Flow

```
User Action
    ↓
React Component
    ↓
Zustand Store (if needed)
    ↓
Socket.io / Axios
    ↓
Express Route / Socket Handler
    ↓
MongoDB / OpenAI API
    ↓
Response
    ↓
Update UI
```

## 🚀 Entry Points

### Development
- **Frontend**: `client/src/main.tsx` → http://localhost:5173
- **Backend**: `server/src/index.ts` → http://localhost:5000

### Production Build
- **Frontend**: `client/dist/index.html`
- **Backend**: `server/dist/index.js`

## 📦 Dependencies Overview

### Frontend Main Dependencies
- react, react-dom, react-router-dom
- socket.io-client
- zustand
- framer-motion
- axios
- fabric
- lucide-react

### Backend Main Dependencies
- express
- socket.io
- mongoose
- jsonwebtoken
- bcryptjs
- multer
- openai

## 🎯 Feature Location Quick Reference

| Feature | Frontend | Backend |
|---------|----------|---------|
| Screen Sharing | `hooks/useScreenShare.ts` | `socket/index.ts` |
| Emoji Reactions | `components/EmojiReactions.tsx` | `socket/index.ts` |
| Mini Games | `components/MiniGames.tsx` | `socket/index.ts` |
| Dark/Light Mode | `store/themeStore.ts` | N/A |
| File Upload | `components/AIAssistant.tsx` | `routes/ai.ts` |
| AI Features | `components/AIAssistant.tsx` | `routes/ai.ts` |
| Music Search | `components/MusicSearch.tsx` | N/A (iTunes API) |

## 📝 Notes

- All CSS is vanilla (no Tailwind)
- TypeScript used throughout
- Modular component architecture
- Clear separation of concerns
- Comprehensive documentation
- Production ready code
