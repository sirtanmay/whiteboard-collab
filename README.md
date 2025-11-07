# 🎨 Collaborative Whiteboard

A real-time collaborative whiteboard application built with Next.js 15, Fabric.js, and Partykit. Draw, sketch, and collaborate with multiple users simultaneously!

![Whiteboard Preview](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

## ✨ Features

### Core Drawing Tools
- **✏️ Pen Tool** - Free-hand drawing with customizable brush
- **📐 Shapes** - Rectangle, Circle, and Line tools
- **🎯 Selection** - Move, resize, and manipulate objects
- **🧹 Eraser** - Remove unwanted elements

### Advanced Features
- **↩️ Undo/Redo** - Full history management with keyboard shortcuts
- **🎨 Color Picker** - 10 preset colors + custom color selector
- **📏 Stroke Width** - Adjustable from 1px to 20px
- **⌨️ Keyboard Shortcuts** - Professional workflow optimization

### 👥 Real-Time Collaboration (NEW!)
- **🚀 Live Sync** - All changes synchronized instantly
- **� Remote Cursors** - See other users' cursors in real-time
- **🏠 Room System** - Create or join collaboration rooms
- **👤 User Presence** - See who's online with you
- **🔗 Share Links** - Easy room sharing with one click

### UI/UX Excellence
- **🌙 Dark Mode Ready** - Beautiful in light and dark themes
- **✨ Smooth Animations** - Powered by Framer Motion
- **📱 Responsive Design** - Works on all screen sizes
- **🎭 Modern UI** - Clean and intuitive interface

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS |
| **Canvas** | Fabric.js |
| **Real-time** | Partykit |
| **State Management** | Zustand |
| **Animations** | Framer Motion |
| **Icons** | React Icons |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies**
```bash
npm install
```

2. **Run the development servers** (Required for collaboration!)

**Option A: Run both servers in separate terminals**

Terminal 1 - Next.js app:
```bash
npm run dev
```

Terminal 2 - Partykit collaboration server:
```bash
npm run dev:party
```

**Option B: Run both at once (Windows PowerShell)**
```bash
npm run dev:all
```

3. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

The Partykit server will run on http://localhost:1999

## 👥 How to Collaborate

### Create a New Room
1. Open the app at http://localhost:3000
2. Click **"Create New Room"**
3. Click **"Copy Link"** button
4. Share the link with collaborators

### Join an Existing Room
**Method 1: Use the shared link**
- Someone shares: `http://localhost:3000?room=abc123xyz`
- Click the link and you're in!

**Method 2: Enter Room ID manually**
- Click **"Join Room"**
- Enter the Room ID
- Click Join

### Collaboration Features
- ✅ See all users' cursors with their names
- ✅ All drawings sync in real-time
- ✅ Connection status indicator (green = connected)
- ✅ View number of online users
- ✅ Works with unlimited users (free tier)

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `V` | Select Tool |
| `P` | Pen Tool |
| `L` | Line Tool |
| `R` | Rectangle Tool |
| `C` | Circle Tool |
| `T` | Text Tool |
| `E` | Eraser Tool |
| `Ctrl/Cmd + Z` | Undo |
| `Ctrl/Cmd + Y` | Redo |
| `Delete/Backspace` | Delete Selected |

## 📁 Project Structure

```
whiteboard-collab/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page with collaboration
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Canvas.tsx         # Main canvas component
│   ├── Toolbar.tsx        # Tool selection toolbar
│   ├── ColorPicker.tsx    # Color and stroke controls
│   ├── KeyboardShortcuts.tsx # Keyboard handler
│   ├── CollaborationPanel.tsx # Room creation/joining UI
│   └── RemoteCursors.tsx  # Display other users' cursors
├── hooks/                 # Custom React hooks
│   └── useCollaboration.ts # Real-time sync logic
├── party/                 # Partykit server
│   └── server.ts          # WebSocket server for collaboration
├── store/                 # State management
│   └── whiteboard.ts      # Zustand store
├── types/                 # TypeScript definitions
│   └── index.ts          # Type definitions
├── lib/                   # Utilities
│   └── utils.ts          # Helper functions
├── partykit.json         # Partykit configuration
└── public/               # Static assets
```

## 🌐 Deploying to Production

### 1. Deploy Next.js App to Vercel

```bash
# Push to GitHub
git add .
git commit -m "Add collaboration features"
git push origin main

# Go to vercel.com and import your repository
# Vercel will auto-detect Next.js and deploy
```

### 2. Deploy Partykit Server

```bash
# Deploy Partykit to their cloud
npx partykit deploy

# You'll get a URL like: your-project.partykit.dev
```

### 3. Update Partykit Host

Edit `hooks/useCollaboration.ts` and change:

```typescript
const socket = new PartySocket({
  host: process.env.NEXT_PUBLIC_PARTYKIT_HOST || 'localhost:1999',
  room: roomId,
});
```

Add environment variable in Vercel:
```
NEXT_PUBLIC_PARTYKIT_HOST=your-project.partykit.dev
```

### 4. That's it! 🎉
Your collaborative whiteboard is now live and accessible worldwide!

## 💰 Cost Breakdown

**100% FREE!**
- ✅ Next.js - Free & Open Source
- ✅ Vercel Hosting - Free tier (perfect for this project)
- ✅ Partykit - Free tier (generous limits, no credit card needed)
- ✅ All libraries - Open source
- ✅ No hidden costs!

Perfect for portfolios, learning, and production use!

## 💡 Usage Tips

1. **Drawing Shapes**: Click and drag to create rectangles, circles, and lines
2. **Free Drawing**: Select the Pen tool and draw naturally
3. **Color Selection**: Use preset colors or pick custom colors
4. **Adjust Stroke**: Use the slider or preset buttons to change line thickness
5. **Select & Modify**: Use the Selection tool to move or delete objects

## 🌟 Why This Project Stands Out

### Technical Excellence
- ✅ Built with Next.js 15's latest App Router
- ✅ Type-safe with TypeScript
- ✅ Optimized performance with proper state management
- ✅ Clean, maintainable code architecture

### Portfolio Value
- 🎨 Demonstrates advanced canvas manipulation
- 🔧 Shows mastery of state management with Zustand
- ⚡ Highlights modern React patterns
- 💼 Proves understanding of professional UI/UX

## 📄 License

This project is licensed under the MIT License.

---

**⭐ Built with ❤️ for the 2025 frontend landscape**

