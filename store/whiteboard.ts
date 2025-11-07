import { create } from "zustand";
import { DrawingTool, ToolOptions, HistoryState } from "@/types";
import type { Canvas } from "fabric";

interface WhiteboardStore {
  // Tool state
  currentTool: DrawingTool;
  setCurrentTool: (tool: DrawingTool) => void;

  // Tool options
  toolOptions: ToolOptions;
  setStrokeColor: (color: string) => void;
  setFillColor: (color: string) => void;
  setStrokeWidth: (width: number) => void;
  setFontSize: (size: number) => void;

  // Canvas state
  canvas: Canvas | null;
  setCanvas: (canvas: Canvas | null) => void;

  // History for undo/redo
  history: HistoryState[];
  historyIndex: number;
  addToHistory: (state: string) => void;
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;

  // UI state
  showColorPicker: boolean;
  setShowColorPicker: (show: boolean) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;

  // Room/Collaboration
  roomId: string | null;
  setRoomId: (id: string | null) => void;
  isConnected: boolean;
  setIsConnected: (connected: boolean) => void;
}

export const useWhiteboardStore = create<WhiteboardStore>((set, get) => ({
  // Initial tool state
  currentTool: "pen",
  setCurrentTool: (tool) => set({ currentTool: tool }),

  // Initial tool options
  toolOptions: {
    strokeColor: "#000000",
    fillColor: "#FFFFFF",
    strokeWidth: 2,
    fontSize: 16,
    fontFamily: "Arial",
  },
  setStrokeColor: (color) =>
    set((state) => ({
      toolOptions: { ...state.toolOptions, strokeColor: color },
    })),
  setFillColor: (color) =>
    set((state) => ({
      toolOptions: { ...state.toolOptions, fillColor: color },
    })),
  setStrokeWidth: (width) =>
    set((state) => ({
      toolOptions: { ...state.toolOptions, strokeWidth: width },
    })),
  setFontSize: (size) =>
    set((state) => ({
      toolOptions: { ...state.toolOptions, fontSize: size },
    })),

  // Canvas
  canvas: null,
  setCanvas: (canvas) => set({ canvas }),

  // History
  history: [],
  historyIndex: -1,
  addToHistory: (state) => {
    const { history, historyIndex } = get();
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push({ canvasState: state, timestamp: Date.now() });

    // Limit history to 50 states
    if (newHistory.length > 50) {
      newHistory.shift();
    }

    set({
      history: newHistory,
      historyIndex: newHistory.length - 1,
    });
  },
  undo: () => {
    const { historyIndex, history, canvas } = get();
    if (historyIndex > 0 && canvas) {
      const newIndex = historyIndex - 1;
      canvas.loadFromJSON(history[newIndex].canvasState, () => {
        canvas.renderAll();
        set({ historyIndex: newIndex });
      });
    }
  },
  redo: () => {
    const { historyIndex, history, canvas } = get();
    if (historyIndex < history.length - 1 && canvas) {
      const newIndex = historyIndex + 1;
      canvas.loadFromJSON(history[newIndex].canvasState, () => {
        canvas.renderAll();
        set({ historyIndex: newIndex });
      });
    }
  },
  canUndo: () => {
    const { historyIndex } = get();
    return historyIndex > 0;
  },
  canRedo: () => {
    const { historyIndex, history } = get();
    return historyIndex < history.length - 1;
  },

  // UI state
  showColorPicker: false,
  setShowColorPicker: (show) => set({ showColorPicker: show }),
  isDarkMode: false,
  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),

  // Room/Collaboration
  roomId: null,
  setRoomId: (id) => set({ roomId: id }),
  isConnected: false,
  setIsConnected: (connected) => set({ isConnected: connected }),
}));
