// Tool types
export type DrawingTool =
  | "select"
  | "pen"
  | "line"
  | "rectangle"
  | "circle"
  | "text"
  | "eraser"
  | "pan";

// Drawing modes
export type DrawingMode = "draw" | "erase" | "select" | "pan";

// Canvas object types
export interface CanvasObject {
  id: string;
  type: string;
  left: number;
  top: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  data?: any;
}

// User/Cursor types for collaboration
export interface User {
  id: string;
  name: string;
  color: string;
  cursor?: {
    x: number;
    y: number;
  };
}

// Canvas state
export interface CanvasState {
  objects: CanvasObject[];
  backgroundColor: string;
}

// History for undo/redo
export interface HistoryState {
  canvasState: string; // JSON stringified canvas state
  timestamp: number;
}

// Tool options
export interface ToolOptions {
  strokeColor: string;
  fillColor: string;
  strokeWidth: number;
  fontSize: number;
  fontFamily: string;
}

// Room/Session
export interface Room {
  id: string;
  name: string;
  users: User[];
  createdAt: number;
}

// Socket events
export interface SocketEvents {
  "canvas:update": (data: any) => void;
  "user:joined": (user: User) => void;
  "user:left": (userId: string) => void;
  "cursor:move": (data: { userId: string; x: number; y: number }) => void;
}

// Color presets
export const COLOR_PRESETS = [
  "#000000", // Black
  "#FFFFFF", // White
  "#EF4444", // Red
  "#F59E0B", // Orange
  "#FCD34D", // Yellow
  "#10B981", // Green
  "#3B82F6", // Blue
  "#8B5CF6", // Purple
  "#EC4899", // Pink
  "#6B7280", // Gray
] as const;

export type ColorPreset = (typeof COLOR_PRESETS)[number];
