"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaUsers, FaLink, FaCopy, FaCheck } from "react-icons/fa";
import { useWhiteboardStore } from "@/store/whiteboard";
import { generateId } from "@/lib/utils";

interface CollaborationPanelProps {
  roomId: string | null;
  onJoinRoom: (id: string) => void;
  isConnected: boolean;
  userCount: number;
}

export default function CollaborationPanel({
  roomId,
  onJoinRoom,
  isConnected,
  userCount,
}: CollaborationPanelProps) {
  const [showPanel, setShowPanel] = useState(!roomId);
  const [inputRoomId, setInputRoomId] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCreateRoom = () => {
    const newRoomId = generateId();
    onJoinRoom(newRoomId);
    setShowPanel(false);
  };

  const handleJoinRoom = () => {
    if (inputRoomId.trim()) {
      onJoinRoom(inputRoomId.trim());
      setShowPanel(false);
    }
  };

  const copyRoomLink = () => {
    const link = `${window.location.origin}?room=${roomId}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (roomId && !showPanel) {
    return (
      <motion.div
        initial={{ x: 100 }}
        animate={{ x: 0 }}
        className="fixed top-24 right-4 z-40"
      >
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3 mb-3">
            <div
              className={`w-3 h-3 rounded-full ${
                isConnected ? "bg-green-500 animate-pulse" : "bg-gray-400"
              }`}
            />
            <div className="flex items-center gap-2">
              <FaUsers className="text-gray-600 dark:text-gray-300" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                {userCount + 1} online
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Room ID:{" "}
              <span className="font-mono">{roomId.slice(0, 8)}...</span>
            </p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={copyRoomLink}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-colors"
            >
              {copied ? (
                <>
                  <FaCheck /> Copied!
                </>
              ) : (
                <>
                  <FaCopy /> Copy Link
                </>
              )}
            </motion.button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 max-w-md w-full mx-4"
      >
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-4">
            <FaUsers className="text-3xl text-blue-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            Collaborate in Real-Time
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Create a room or join an existing one
          </p>
        </div>

        <div className="space-y-4">
          {/* Create Room */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleCreateRoom}
            className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-xl font-medium transition-all shadow-lg"
          >
            <FaLink className="text-xl" />
            Create New Room
          </motion.button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300 dark:border-gray-600" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white dark:bg-gray-800 text-gray-500">
                or
              </span>
            </div>
          </div>

          {/* Join Room */}
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Enter Room ID"
              value={inputRoomId}
              onChange={(e) => setInputRoomId(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleJoinRoom()}
              className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-xl focus:border-blue-500 focus:outline-none dark:bg-gray-700 dark:text-white"
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleJoinRoom}
              disabled={!inputRoomId.trim()}
              className="w-full px-6 py-3 bg-gray-800 dark:bg-gray-700 hover:bg-gray-900 dark:hover:bg-gray-600 text-white rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Join Room
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
