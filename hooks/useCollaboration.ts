"use client";

import { useEffect, useRef, useState } from "react";
import PartySocket from "partysocket";
import { useWhiteboardStore } from "@/store/whiteboard";
import { debounce } from "@/lib/utils";

interface CollaborationMessage {
  type:
    | "canvas-update"
    | "cursor-move"
    | "user-joined"
    | "user-left"
    | "init"
    | "object-added";
  userId?: string;
  name?: string;
  users?: Array<{ id: string; name: string }>;
  data?: any;
  object?: any;
  x?: number;
  y?: number;
}

interface RemoteUser {
  id: string;
  name: string;
  cursor?: { x: number; y: number };
  color: string;
}

const COLORS = [
  "#EF4444",
  "#F59E0B",
  "#10B981",
  "#3B82F6",
  "#8B5CF6",
  "#EC4899",
];

export function useCollaboration(roomId: string) {
  const socketRef = useRef<PartySocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [remoteUsers, setRemoteUsers] = useState<RemoteUser[]>([]);
  const { canvas, setIsConnected: setStoreConnected } = useWhiteboardStore();
  const isUpdatingRef = useRef(false);
  const lastObjectCountRef = useRef(0);

  useEffect(() => {
    // Don't connect if no roomId or no canvas
    if (!roomId || !canvas || roomId === "") return;

    // Connect to Partykit server
    const socket = new PartySocket({
      host: "localhost:1999", // Local dev server
      room: roomId,
    });

    socketRef.current = socket;

    socket.addEventListener("open", () => {
      console.log("Connected to collaboration server");
      setIsConnected(true);
      setStoreConnected(true);
    });

    socket.addEventListener("message", (event) => {
      const message: CollaborationMessage = JSON.parse(event.data);

      switch (message.type) {
        case "init":
          // Initialize with current users
          if (message.users) {
            setRemoteUsers(
              message.users
                .filter((u) => u.id !== message.userId)
                .map((u, i) => ({
                  ...u,
                  color: COLORS[i % COLORS.length],
                }))
            );
          }
          break;

        case "user-joined":
          if (message.userId && message.name) {
            setRemoteUsers((prev) => [
              ...prev,
              {
                id: message.userId!,
                name: message.name!,
                color: COLORS[prev.length % COLORS.length],
              },
            ]);
          }
          break;

        case "user-left":
          if (message.userId) {
            setRemoteUsers((prev) =>
              prev.filter((u) => u.id !== message.userId)
            );
          }
          break;

        case "canvas-update":
          // Update canvas from remote user - ALWAYS apply to stay in sync
          if (message.data && !isUpdatingRef.current) {
            const remoteData = message.data;

            isUpdatingRef.current = true;
            canvas.loadFromJSON(remoteData).then(() => {
              canvas.renderAll();
              setTimeout(() => {
                isUpdatingRef.current = false;
              }, 200);
            });
          }
          break;

        case "cursor-move":
          if (
            message.userId &&
            message.x !== undefined &&
            message.y !== undefined
          ) {
            setRemoteUsers((prev) =>
              prev.map((u) =>
                u.id === message.userId
                  ? { ...u, cursor: { x: message.x!, y: message.y! } }
                  : u
              )
            );
          }
          break;
      }
    });

    socket.addEventListener("close", () => {
      console.log("Disconnected from collaboration server");
      setIsConnected(false);
      setStoreConnected(false);
    });

    socket.addEventListener("error", (error) => {
      console.error("WebSocket error:", error);
    });

    return () => {
      socket.close();
    };
  }, [roomId, canvas, setStoreConnected]);

  // Broadcast canvas changes
  const broadcastCanvasUpdate = useRef(
    debounce((canvasData: any) => {
      if (
        socketRef.current &&
        socketRef.current.readyState === WebSocket.OPEN
      ) {
        socketRef.current.send(
          JSON.stringify({
            type: "canvas-update",
            data: canvasData,
          })
        );
      }
    }, 300) // Increased debounce to avoid conflicts
  ).current;

  // Broadcast cursor movement
  const broadcastCursorMove = useRef(
    debounce((x: number, y: number) => {
      if (
        socketRef.current &&
        socketRef.current.readyState === WebSocket.OPEN
      ) {
        socketRef.current.send(
          JSON.stringify({
            type: "cursor-move",
            x,
            y,
          })
        );
      }
    }, 50)
  ).current;

  // Listen to canvas changes
  useEffect(() => {
    if (!canvas) return;

    const broadcastUpdate = () => {
      if (!isUpdatingRef.current) {
        const canvasData = canvas.toJSON();
        broadcastCanvasUpdate(canvasData);
      }
    };

    // Broadcast when objects are modified or created
    canvas.on("object:modified", broadcastUpdate);
    canvas.on("path:created", broadcastUpdate);
    canvas.on("object:removed", broadcastUpdate);

    return () => {
      canvas.off("object:modified", broadcastUpdate);
      canvas.off("path:created", broadcastUpdate);
      canvas.off("object:removed", broadcastUpdate);
    };
  }, [canvas, broadcastCanvasUpdate]);

  // Track cursor movement
  useEffect(() => {
    if (!canvas) return;

    const handleMouseMove = (event: any) => {
      const pointer = canvas.getScenePoint(event.e);
      broadcastCursorMove(pointer.x, pointer.y);
    };

    canvas.on("mouse:move", handleMouseMove);

    return () => {
      canvas.off("mouse:move", handleMouseMove);
    };
  }, [canvas, broadcastCursorMove]);

  return { isConnected, remoteUsers };
}
