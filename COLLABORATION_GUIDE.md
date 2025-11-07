# 🚀 Quick Start Guide for Collaboration

## Local Development (Testing with Friends)

### Step 1: Start Both Servers

Open TWO terminal windows:

**Terminal 1:**
```bash
cd whiteboard-collab
npm run dev
```

**Terminal 2:**
```bash
cd whiteboard-collab  
npm run dev:party
```

### Step 2: Create a Room

1. Open http://localhost:3000
2. Click "Create New Room"
3. You'll see a room created with:
   - Room ID shown in top-right
   - "Copy Link" button

### Step 3: Invite Others (Same Network)

**Option A: Share Link**
1. Click "Copy Link"
2. Find your local IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
3. Share: `http://YOUR_IP:3000?room=ROOM_ID`
   - Example: `http://192.168.1.100:3000?room=abc123`

**Option B: Share Room ID**
1. Tell them to go to `http://YOUR_IP:3000`
2. Give them the Room ID
3. They click "Join Room" and enter the ID

### Step 4: Collaborate!
- Draw and see it appear on all screens instantly
- See each other's cursors with names
- Everyone can draw simultaneously

---

## Production Deployment (Share Worldwide)

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/whiteboard-collab.git
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "New Project"
4. Import your repository
5. Click "Deploy"
6. Wait ~2 minutes
7. You get: `https://your-project.vercel.app`

### Step 3: Deploy Partykit

```bash
npx partykit deploy
```

You'll get: `your-project.partykit.dev`

### Step 4: Connect Them

1. Go to Vercel Dashboard
2. Your Project → Settings → Environment Variables
3. Add:
   - Name: `NEXT_PUBLIC_PARTYKIT_HOST`
   - Value: `your-project.partykit.dev`
4. Redeploy

### Step 5: Share Worldwide! 🌍

Now anyone can:
1. Visit `https://your-project.vercel.app`
2. Create or join rooms
3. Collaborate in real-time from anywhere!

---

## Troubleshooting

### "Cannot connect to collaboration server"
- Make sure BOTH servers are running
- Check Partykit is on port 1999: http://localhost:1999

### "Room not syncing"
- Refresh the page
- Make sure you're in the same room ID
- Check browser console for errors

### "Others can't join my room (local)"
- Make sure you're on the same WiFi network
- Use your local IP address, not "localhost"
- Check firewall settings

### "Production not working"
- Verify Partykit environment variable is set
- Check Partykit deploy was successful
- Redeploy Vercel after adding env variables

---

## Tips for Best Experience

✅ **Use Chrome/Edge** - Best WebSocket support
✅ **Stable Connection** - WiFi or ethernet preferred
✅ **Modern Browser** - Update to latest version
✅ **Share Room Links** - Easier than typing IDs

---

Need help? Check the main README.md or open an issue!
