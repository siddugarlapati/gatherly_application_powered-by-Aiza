# Quick Start Guide - Gather

Get up and running with Gather in 5 minutes!

## 🚀 Quick Setup

### 1. Install Dependencies (2 minutes)

```bash
# Install root dependencies
npm install

# Install client dependencies
cd client
npm install

# Install server dependencies
cd ../server
npm install
cd ..
```

### 2. Setup Environment Variables (1 minute)

**Create `server/.env`:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/gather
JWT_SECRET=my_super_secret_key_12345
OPENAI_API_KEY=your_openai_api_key_here
CLIENT_URL=http://localhost:5173
```

**Create `client/.env`:**
```env
VITE_API_URL=http://localhost:5000
```

### 3. Start MongoDB (if using local)

```bash
# macOS (with Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

Or use MongoDB Atlas (cloud) - see DEPLOYMENT.md

### 4. Run the App (1 minute)

```bash
# From root directory
npm run dev
```

This starts both frontend (http://localhost:5173) and backend (http://localhost:5000)

### 5. Create Your First Room (1 minute)

1. Open http://localhost:5173
2. Click "Sign Up"
3. Enter email, password, and display name
4. Click "Create Room"
5. Choose "Fun Mode" or "Study Mode"
6. Select room type and create!

## 🎮 Try These Features

### Fun Mode
- **Chat**: Send messages in real-time
- **Music**: Click music icon → search for songs → preview
- **Games**: Click gamepad icon → start trivia quiz
- **Reactions**: Click smile icon → send emoji reactions
- **Screen Share**: Click monitor icon → share your screen

### Study Mode
- **AI Assistant**: Click bot icon → upload a text file → ask questions
- **Whiteboard**: Click file icon → draw collaboratively
- **Screen Share**: Share presentations or tutorials
- **Chat**: Discuss study topics

## 🎨 Toggle Theme

Click the sun/moon icon in the top right to switch between dark and light modes!

## 🔧 Troubleshooting

### "Cannot connect to MongoDB"
- Make sure MongoDB is running
- Or use MongoDB Atlas (free cloud database)

### "AI features not working"
- Add your OpenAI API key to `server/.env`
- Get one at https://platform.openai.com/api-keys

### "Port already in use"
- Change PORT in `server/.env` to another number (e.g., 5001)
- Update VITE_API_URL in `client/.env` accordingly

### "WebSocket connection failed"
- Make sure both servers are running
- Check that CLIENT_URL in server/.env matches your frontend URL

## 📚 Next Steps

- Read FEATURES.md for complete feature list
- Check DEPLOYMENT.md for production deployment
- Explore the codebase:
  - `client/src/components/` - UI components
  - `client/src/pages/` - Page components
  - `server/src/routes/` - API endpoints
  - `server/src/socket/` - Real-time handlers

## 🎯 Key Files to Know

```
gather/
├── client/src/
│   ├── App.tsx              # Main app component
│   ├── pages/
│   │   ├── Login.tsx        # Login/Register page
│   │   ├── Home.tsx         # Dashboard
│   │   ├── CreateRoom.tsx   # Room creation
│   │   └── Room.tsx         # Room container
│   ├── components/
│   │   ├── FunModeRoom.tsx  # Fun mode UI
│   │   ├── StudyModeRoom.tsx # Study mode UI
│   │   ├── Chat.tsx         # Chat component
│   │   ├── AIAssistant.tsx  # AI panel
│   │   ├── MiniGames.tsx    # Games
│   │   └── EmojiReactions.tsx # Reactions
│   └── store/
│       ├── authStore.ts     # Auth state
│       ├── roomStore.ts     # Room state
│       └── themeStore.ts    # Theme state
└── server/src/
    ├── index.ts             # Server entry
    ├── routes/
    │   ├── auth.ts          # Auth endpoints
    │   ├── rooms.ts         # Room endpoints
    │   └── ai.ts            # AI endpoints
    └── socket/
        └── index.ts         # Socket handlers
```

## 💡 Tips

1. **Multiple Users**: Open multiple browser windows/tabs to test real-time features
2. **AI Testing**: Upload a .txt file with some content to test AI features
3. **Music Search**: Try searching for popular artists or songs
4. **Games**: Start a trivia game and answer questions to see scores update
5. **Reactions**: Send emoji reactions to see them float up the screen!

## 🆘 Need Help?

- Check the console (F12) for error messages
- Review server logs in the terminal
- Make sure all environment variables are set
- Verify MongoDB is running and accessible

## 🎉 You're Ready!

Start collaborating with Gather! Create rooms, invite friends, and enjoy real-time communication with AI-powered features.

Happy collaborating! 🚀
