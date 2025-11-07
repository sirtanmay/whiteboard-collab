'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPalette } from 'react-icons/fa';
import { useWhiteboardStore } from '@/store/whiteboard';
import { COLOR_PRESETS } from '@/types';
import { cn } from '@/lib/utils';

export default function ColorPicker() {
  const { 
    toolOptions, 
    setStrokeColor, 
    setStrokeWidth, 
    showColorPicker, 
    setShowColorPicker 
  } = useWhiteboardStore();

  const strokeWidths = [1, 2, 4, 6, 8, 12, 16];

  return (
    <motion.div
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-24 left-1/2 -translate-x-1/2 z-40"
    >
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-3 border border-gray-200 dark:border-gray-700">
        {/* Color Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowColorPicker(!showColorPicker)}
          className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
        >
          <div className="flex items-center gap-2">
            <FaPalette className="text-gray-600 dark:text-gray-300" />
            <div
              className="w-8 h-8 rounded-lg border-2 border-gray-300 dark:border-gray-600"
              style={{ backgroundColor: toolOptions.strokeColor }}
            />
          </div>
        </motion.button>

        {/* Color Picker Dropdown */}
        <AnimatePresence>
          {showColorPicker && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700"
            >
              {/* Color Presets */}
              <div className="mb-3">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 font-medium">
                  Color
                </p>
                <div className="grid grid-cols-5 gap-2">
                  {COLOR_PRESETS.map((color) => (
                    <motion.button
                      key={color}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setStrokeColor(color)}
                      className={cn(
                        'w-10 h-10 rounded-lg border-2 transition-all',
                        toolOptions.strokeColor === color
                          ? 'border-blue-500 shadow-lg scale-110'
                          : 'border-gray-300 dark:border-gray-600'
                      )}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              {/* Custom Color Input */}
              <div className="mb-3">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 font-medium">
                  Custom Color
                </p>
                <input
                  type="color"
                  value={toolOptions.strokeColor}
                  onChange={(e) => setStrokeColor(e.target.value)}
                  className="w-full h-10 rounded-lg cursor-pointer border-2 border-gray-300 dark:border-gray-600"
                />
              </div>

              {/* Stroke Width */}
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 font-medium">
                  Stroke Width: {toolOptions.strokeWidth}px
                </p>
                <div className="flex gap-2">
                  {strokeWidths.map((width) => (
                    <motion.button
                      key={width}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setStrokeWidth(width)}
                      className={cn(
                        'flex items-center justify-center w-10 h-10 rounded-lg border-2 transition-all',
                        toolOptions.strokeWidth === width
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                          : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                      )}
                    >
                      <div
                        className="rounded-full bg-gray-800 dark:bg-gray-200"
                        style={{
                          width: `${Math.min(width, 8)}px`,
                          height: `${Math.min(width, 8)}px`,
                        }}
                      />
                    </motion.button>
                  ))}
                </div>
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={toolOptions.strokeWidth}
                  onChange={(e) => setStrokeWidth(Number(e.target.value))}
                  className="w-full mt-3"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
