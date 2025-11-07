"use client";

import React from "react";
import { motion } from "framer-motion";

interface RemoteUser {
  id: string;
  name: string;
  cursor?: { x: number; y: number };
  color: string;
}

interface RemoteCursorsProps {
  users: RemoteUser[];
}

export default function RemoteCursors({ users }: RemoteCursorsProps) {
  return (
    <>
      {users.map((user) =>
        user.cursor ? (
          <motion.div
            key={user.id}
            className="fixed pointer-events-none z-50"
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              x: user.cursor.x,
              y: user.cursor.y,
            }}
            transition={{ duration: 0.05 }}
          >
            {/* Cursor */}
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              style={{ transform: "translate(-2px, -2px)" }}
            >
              <path
                d="M5.65376 12.3673L8.59868 19.1187C8.8687 19.7114 9.66749 19.7827 10.0314 19.2405L13.4661 14.6102C13.6842 14.2802 14.0937 14.1342 14.4801 14.2448L19.3864 15.6667C20.0313 15.8525 20.6344 15.3108 20.5235 14.6403L17.9337 1.96507C17.8303 1.34683 17.1307 1.05123 16.5721 1.39451L4.23928 8.84223C3.64995 9.20191 3.70683 10.0812 4.34753 10.3614L5.65376 12.3673Z"
                fill={user.color}
                stroke="white"
                strokeWidth="1.5"
              />
            </svg>

            {/* Username label */}
            <div
              className="ml-4 mt-1 px-2 py-1 rounded text-xs font-medium text-white whitespace-nowrap"
              style={{ backgroundColor: user.color }}
            >
              {user.name}
            </div>
          </motion.div>
        ) : null
      )}
    </>
  );
}
