'use client';

import { useEffect } from 'react';
import { useWhiteboardStore } from '@/store/whiteboard';

export default function KeyboardShortcuts() {
  const { setCurrentTool, undo, redo } = useWhiteboardStore();

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Don't trigger shortcuts if typing in input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      // Tool shortcuts (only when not holding Ctrl/Cmd)
      if (!e.ctrlKey && !e.metaKey) {
        switch (e.key.toLowerCase()) {
          case 'v':
            setCurrentTool('select');
            break;
          case 'p':
            setCurrentTool('pen');
            break;
          case 'l':
            setCurrentTool('line');
            break;
          case 'r':
            setCurrentTool('rectangle');
            break;
          case 'c':
            setCurrentTool('circle');
            break;
          case 't':
            setCurrentTool('text');
            break;
          case 'e':
            setCurrentTool('eraser');
            break;
        }
      }

      // Undo/Redo with Ctrl/Cmd
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey) {
        if (e.key.toLowerCase() === 'z') {
          e.preventDefault();
          undo();
        } else if (e.key.toLowerCase() === 'y') {
          e.preventDefault();
          redo();
        }
      }

      // Redo with Ctrl+Shift+Z
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        redo();
      }
    };

    globalThis.addEventListener('keydown', handleKeyPress);
    return () => globalThis.removeEventListener('keydown', handleKeyPress);
  }, [setCurrentTool, undo, redo]);

  return null; // This component doesn't render anything
}
