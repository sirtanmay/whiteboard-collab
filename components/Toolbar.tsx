'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  FaHandPointer,
  FaPen,
  FaMinus,
  FaSquare,
  FaCircle,
  FaFont,
  FaEraser,
  FaUndo,
  FaRedo,
  FaDownload,
  FaTrash,
} from 'react-icons/fa';
import { useWhiteboardStore } from '@/store/whiteboard';
import { DrawingTool } from '@/types';
import { cn } from '@/lib/utils';

const tools: { icon: React.ReactNode; tool: DrawingTool; label: string }[] = [
  { icon: <FaHandPointer />, tool: 'select', label: 'Select (V)' },
  { icon: <FaPen />, tool: 'pen', label: 'Pen (P)' },
  { icon: <FaMinus />, tool: 'line', label: 'Line (L)' },
  { icon: <FaSquare />, tool: 'rectangle', label: 'Rectangle (R)' },
  { icon: <FaCircle />, tool: 'circle', label: 'Circle (C)' },
  { icon: <FaFont />, tool: 'text', label: 'Text (T)' },
  { icon: <FaEraser />, tool: 'eraser', label: 'Eraser (E)' },
];

export default function Toolbar() {
  const {
    currentTool,
    setCurrentTool,
    undo,
    redo,
    canUndo,
    canRedo,
    canvas,
  } = useWhiteboardStore();

  const handleClearCanvas = () => {
    if (canvas && confirm('Clear the entire canvas?')) {
      canvas.clear();
      canvas.backgroundColor = '#ffffff';
      canvas.renderAll();
    }
  };

  const handleExport = () => {
    if (!canvas) return;
    
    const dataURL = canvas.toDataURL({
      format: 'png',
      quality: 1,
      multiplier: 2,
    });
    
    const link = document.createElement('a');
    link.download = `whiteboard-${Date.now()}.png`;
    link.href = dataURL;
    link.click();
  };

  return (
    <motion.div
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50"
    >
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-3 flex items-center gap-2 border border-gray-200 dark:border-gray-700">
        {/* Drawing Tools */}
        <div className="flex items-center gap-1 pr-2 border-r border-gray-300 dark:border-gray-600">
          {tools.map(({ icon, tool, label }) => (
            <motion.button
              key={tool}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentTool(tool)}
              className={cn(
                'p-3 rounded-lg transition-all duration-200 relative group',
                currentTool === tool
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              )}
              title={label}
            >
              {icon}
              {currentTool === tool && (
                <motion.div
                  layoutId="activeToolIndicator"
                  className="absolute inset-0 bg-blue-500 rounded-lg -z-10"
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* History Controls */}
        <div className="flex items-center gap-1 pr-2 border-r border-gray-300 dark:border-gray-600">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={undo}
            disabled={!canUndo()}
            className={cn(
              'p-3 rounded-lg transition-all',
              canUndo()
                ? 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                : 'text-gray-400 dark:text-gray-600 cursor-not-allowed'
            )}
            title="Undo (Ctrl+Z)"
          >
            <FaUndo />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={redo}
            disabled={!canRedo()}
            className={cn(
              'p-3 rounded-lg transition-all',
              canRedo()
                ? 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                : 'text-gray-400 dark:text-gray-600 cursor-not-allowed'
            )}
            title="Redo (Ctrl+Y)"
          >
            <FaRedo />
          </motion.button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleExport}
            className="p-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
            title="Export as PNG"
          >
            <FaDownload />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleClearCanvas}
            className="p-3 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
            title="Clear Canvas"
          >
            <FaTrash />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
