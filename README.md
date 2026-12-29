# 🎥 Gatherly - Video Chat Platform Powered by AIZA

> **Prototype status:** not a verified production service. The screen-sharing toolbar currently manages local display capture and emits room status; it does not wire the captured display tracks into peer connections. This draft fixes capture cleanup on stop, room changes and unmount, handles canceled/late permission requests, and suppresses duplicate capture requests. Run `node --test tests/screenCapture.test.mjs` on Node 24 for synthetic lifecycle tests; no real devices, browser or network are used. Full browser, WebRTC, authorization, document storage, AI provider, dependency and deployment validation remain pending. Do not use private meeting content or real accounts for testing.

<div align="center">

![Gatherly Logo](https://img.shields.io/badge/Gatherly-Video%20Chat-0ea5e9?style=for-the-badge&logo=video&logoColor=white)

**A modern, feature-rich video conferencing platform with AI-powered study tools and interactive games**

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-43853D?style=flat&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Socket.io](https://img.shields.io/badge/Socket.io-black?style=flat&logo=socket.io&badgeColor=010101)](https://socket.io/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=flat&logo=mongodb&logoColor=white)](https://www.mongodb.com/)

[Features](#-features) • [Demo](#-demo) • [Installation](#-installation) • [Usage](#-usage) • [Documentation](#-documentation)

</div>

---

## 🌟 Overview

Gatherly is a comprehensive video conferencing platform that combines real-time communication with AI-powered productivity tools. Whether you're studying, working, or having fun with friends, Gatherly provides the perfect environment for collaboration.

### 🎯 Key Highlights

- **Dual Mode System**: Study Mode for productivity, Fun Mode for entertainment
- **AI-Powered Features**: Document analysis, note-taking, podcast generation
- **Interactive Games**: Trivia, Memory Match, Reaction Time
- **Collaborative Tools**: Whiteboard, screen sharing, emoji reactions
- **Meeting Management**: Schedule meetings, recent rooms, upcoming events

---

## ✨ Features

### 🎓 Study Mode

#### AI Assistant
- **Document Upload**: PDFs, Word, Excel, PowerPoint, videos, audio
- **AI Chat**: Context-aware conversations with Hugging Face Mixtral-8x7B
- **Note-Taking**: AI-generated summaries, insights, and key points
- **Podcast Generator**: Convert study materials to audio (1-4 speakers)
- **Vector Search**: Semantic search across all documents
- **Content Transformations**: Automatic summarization and analysis

#### Collaboration Tools
- **Whiteboard**: Full-featured drawing with multiple tools
  - Pen, Eraser, Shapes (Rectangle, Circle)
  - Color palette (8 colors)
  - Adjustable line width
  - Undo/Redo functionality
  - Download as PNG
  - Real-time collaboration
- **Screen Sharing**: Share your screen with participants
- **Video Chat**: HD video with up to 50 participants
- **Text Chat**: Real-time messaging
- **Emoji Reactions**: Express yourself quickly

### 🎮 Fun Mode

#### Mini Games
1. **Trivia Quiz**
   - 8 different questions
   - Multiple choice format
   - Instant feedback
   - Score tracking

2. **Memory Match**
   - 16 cards (8 pairs)
   - Fun emoji symbols
   - Smooth animations
   - Match detection

3. **Reaction Time**
   - Test your reflexes
   - Millisecond precision
   - Performance ratings
   - Challenge friends

#### Entertainment
- **YouTube Integration**: Watch videos together
- **Music Sync**: Listen to music simultaneously
- **Media Player**: Synchronized playback controls

### 🏠 Home Dashboard

#### Meeting Management
- **Schedule Meeting**: Plan future meetings with calendar
- **Recent Rooms**: Quick access to previously joined rooms
- **Upcoming Meetings**: View and manage scheduled meetings
- **Room History**: Track past sessions

#### User Features
- **Profile Management**: Customize your profile
- **Theme Toggle**: Light/Dark mode
- **Quick Join**: Enter room ID to join instantly
- **Create Room**: Start new sessions with custom settings

---

## 🚀 Tech Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **Socket.IO** - Real-time communication
- **MongoDB** - Database
- **Mongoose** - ODM
- **Multer** - File uploads

### AI & ML
- **Hugging Face API** - AI models
- **Mixtral-8x7B** - Text generation
- **Flan-T5** - Fallback model

### Real-Time Features
- **WebRTC** - Peer-to-peer video/audio
- **Socket.IO** - WebSocket communication
- **Canvas API** - Whiteboard drawing

---

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (v6 or higher)
- npm or yarn

### Clone Repository
```bash
git clone https://github.com/siddugarlapati/gatherly_application_powered-by-Aiza.git
cd gatherly_application_powered-by-Aiza
```

### Install Dependencies

#### Server
```bash
cd server
npm install
```

#### Client
```bash
cd client
npm install
```

#### Shared
```bash
cd shared
npm install
```

### Environment Setup

#### Server (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/gatherly
JWT_SECRET=your_jwt_secret_here
CLIENT_URL=http://localhost:5173
```

#### Client (.env)
```env
VITE_API_URL=http://localhost:5000
VITE_SOCKET_URL=http://localhost:5000
```

### Run Application

#### Development Mode

**Terminal 1 - Server:**
```bash
cd server
npm run dev
```

**Terminal 2 - Client:**
```bash
cd client
npm run dev
```

#### Production Build

**Server:**
```bash
cd server
npm run build
npm start
```

**Client:**
```bash
cd client
npm run build
npm run preview
```

---

## 🎯 Usage

### Quick Start

1. **Register/Login**
   - Open `http://localhost:5173`
   - Create an account or login

2. **Create a Room**
   - Click "Create New Room"
   - Choose Study or Fun mode
   - Set room type (Open/Private)
   - Add password if needed

3. **Join a Room**
   - Enter room ID
   - Enter password (if required)
   - Click "Join Room"

### Study Mode Workflow

1. **Upload Documents**
   - Click Upload button (📤)
   - Select PDFs, docs, videos
   - Wait for processing

2. **Generate AI Notes**
   - Click Notes button (📖)
   - Choose: Summary, Insights, or Key Points
   - Review and edit

3. **Use Whiteboard**
   - Click Whiteboard button (📝)
   - Select tools and colors
   - Draw collaboratively

4. **Ask AI Questions**
   - Click AI Assistant (🤖)
   - Type your question
   - Get instant answers

### Fun Mode Workflow

1. **Start a Game**
   - Click Games button (🎮)
   - Choose: Trivia, Memory, or Reaction
   - Play with friends

2. **Watch Together**
   - Click Media button
   - Search YouTube videos
   - Watch synchronized

3. **Listen to Music**
   - Click Music button
   - Search for songs
   - Listen together

---

## 📚 Documentation

### Comprehensive Guides
- [AI Assistant Guide](AI_ASSISTANT_GUIDE.md)
- [Games & Whiteboard Guide](GAMES_AND_WHITEBOARD_GUIDE.md)
- [Video/Audio Implementation](VIDEO_AUDIO_IMPLEMENTATION.md)
- [Camera Troubleshooting](CAMERA_MIC_TROUBLESHOOTING.md)
- [New Home Features](NEW_HOME_FEATURES_GUIDE.md)
- [Study Mode Features](STUDY_MODE_FEATURES.md)
- [Quick Start Guide](STUDY_MODE_QUICKSTART.md)

### API Documentation
- [REST API Endpoints](docs/API.md)
- [Socket Events](docs/SOCKET_EVENTS.md)
- [WebRTC Implementation](docs/WEBRTC.md)

---

## 🏗️ Project Structure

```
gatherly/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom hooks
│   │   ├── store/         # State management
│   │   └── styles/        # CSS files
│   └── public/            # Static assets
├── server/                # Backend Node.js application
│   ├── src/
│   │   ├── routes/        # API routes
│   │   ├── models/        # Database models
│   │   ├── socket/        # Socket.IO handlers
│   │   └── config/        # Configuration
│   └── uploads/           # File uploads
├── shared/                # Shared types and constants
└── docs/                  # Documentation
```

---

## 🎨 Screenshots

### Home Dashboard
![Home Dashboard](screenshots/home.png)

### Study Mode
![Study Mode](screenshots/study-mode.png)

### Fun Mode
![Fun Mode](screenshots/fun-mode.png)

### AI Assistant
![AI Assistant](screenshots/ai-assistant.png)

### Whiteboard
![Whiteboard](screenshots/whiteboard.png)

### Games
![Games](screenshots/games.png)

---

## 🔧 Configuration

### WebRTC Configuration
```typescript
{
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' }
  ]
}
```

### Socket.IO Configuration
```typescript
{
  transports: ['websocket', 'polling'],
  reconnection: true,
  reconnectionDelay: 1000,
  reconnectionAttempts: 5
}
```

---

## 🚀 Deployment

### Heroku
```bash
# Login to Heroku
heroku login

# Create app
heroku create gatherly-app

# Add MongoDB
heroku addons:create mongolab

# Deploy
git push heroku main
```

### Vercel (Frontend)
```bash
cd client
vercel --prod
```

### Railway (Backend)
```bash
cd server
railway up
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Write meaningful commit messages
- Add tests for new features
- Update documentation
- Follow existing code style

---

## 🐛 Known Issues

- [ ] Camera permission prompt may not appear on first load (refresh fixes it)
- [ ] AI responses may be slow on first request (model loading)
- [ ] Mobile whiteboard needs touch optimization
- [ ] Screen sharing not supported on iOS Safari

---

## 📝 Changelog

### Version 1.0.0 (Current)
- ✅ Initial release
- ✅ Study Mode with AI features
- ✅ Fun Mode with games
- ✅ Whiteboard collaboration
- ✅ Meeting scheduling
- ✅ Recent rooms feature
- ✅ Video/audio chat
- ✅ Screen sharing

### Upcoming Features
- [ ] Recording functionality
- [ ] Breakout rooms
- [ ] Virtual backgrounds
- [ ] Calendar integration
- [ ] Mobile apps
- [ ] End-to-end encryption

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Authors

- **Siddu Garlapati** - *Initial work* - [GitHub](https://github.com/siddugarlapati)

---

## 🙏 Acknowledgments

- **AIZA Notebook** - Inspiration for AI features
- **Hugging Face** - Free AI models
- **Socket.IO** - Real-time communication
- **WebRTC** - Peer-to-peer video/audio
- **React Community** - Amazing ecosystem

---

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/siddugarlapati/gatherly_application_powered-by-Aiza/issues)
- **Email**: siddugarlapati.09@gmail.com
- **Documentation**: [Full Docs](docs/)

---

## ⭐ Star History

If you find this project useful, please consider giving it a star!

[![Star History Chart](https://api.star-history.com/svg?repos=siddugarlapati/gatherly_application_powered-by-Aiza&type=Date)](https://star-history.com/#siddugarlapati/gatherly_application_powered-by-Aiza&Date)

---

<div align="center">

**Made with ❤️ by Siddu Garlapati**

[⬆ Back to Top](#-gatherly---video-chat-platform-powered-by-aiza)

</div>
