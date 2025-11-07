"use client";

import { useState, useEffect } from "react";
import Canvas from "@/components/Canvas";
import Toolbar from "@/components/Toolbar";
import ColorPicker from "@/components/ColorPicker";
import KeyboardShortcuts from "@/components/KeyboardShortcuts";
import CollaborationPanel from "@/components/CollaborationPanel";
import RemoteCursors from "@/components/RemoteCursors";
import { useCollaboration } from "@/hooks/useCollaboration";

export default function Home() {
  const [roomId, setRoomId] = useState<string | null>(null);

  // Check for room ID in URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlRoomId = params.get("room");
    if (urlRoomId) {
      setRoomId(urlRoomId);
    }
  }, []);

  // Use collaboration hook only when there's a room
  const { isConnected, remoteUsers } = useCollaboration(roomId || "");

  const handleJoinRoom = (id: string) => {
    setRoomId(id);
    // Update URL without reload
    const url = new URL(window.location.href);
    url.searchParams.set("room", id);
    window.history.pushState({}, "", url);
  };

  return (
    <main className="w-screen h-screen overflow-hidden bg-white dark:bg-gray-900">
      <Toolbar />
      <ColorPicker />
      <KeyboardShortcuts />

      <CollaborationPanel
        roomId={roomId}
        onJoinRoom={handleJoinRoom}
        isConnected={isConnected}
        userCount={remoteUsers.length}
      />

      <RemoteCursors users={remoteUsers} />

      <Canvas />
    </main>
  );
}
