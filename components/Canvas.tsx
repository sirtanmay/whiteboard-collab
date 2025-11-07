"use client";

import React, { useEffect, useRef } from "react";
import {
  Canvas as FabricCanvas,
  Circle,
  Rect,
  Line,
  PencilBrush,
} from "fabric";
import { useWhiteboardStore } from "@/store/whiteboard";

export default function Canvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fabricCanvasRef = useRef<FabricCanvas | null>(null);

  const {
    currentTool,
    toolOptions,
    setCanvas,
    addToHistory,
    setShowColorPicker,
  } = useWhiteboardStore();

  const isDrawing = useRef(false);
  const currentShape = useRef<any>(null);
  const startPoint = useRef<{ x: number; y: number } | null>(null);

  // Initialize canvas
  useEffect(() => {
    if (!canvasRef.current || fabricCanvasRef.current) return;

    const canvas = new FabricCanvas(canvasRef.current, {
      width: globalThis.innerWidth,
      height: globalThis.innerHeight,
      backgroundColor: "#ffffff",
    });

    fabricCanvasRef.current = canvas;
    setCanvas(canvas);

    // Save initial state
    setTimeout(() => {
      addToHistory(JSON.stringify(canvas.toJSON()));
    }, 100);

    // Handle window resize
    const handleResize = () => {
      canvas.setDimensions({
        width: globalThis.innerWidth,
        height: globalThis.innerHeight,
      });
      canvas.renderAll();
    };

    globalThis.addEventListener("resize", handleResize);

    return () => {
      globalThis.removeEventListener("resize", handleResize);
      canvas.dispose();
      fabricCanvasRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run once on mount

  // Update canvas mode based on tool
  useEffect(() => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    // Enable/disable selection
    canvas.selection = currentTool === "select";

    // Enable/disable drawing mode for pen
    canvas.isDrawingMode = currentTool === "pen";

    if (currentTool === "pen") {
      // Initialize PencilBrush for free drawing
      const brush = new PencilBrush(canvas);
      brush.color = toolOptions.strokeColor;
      brush.width = toolOptions.strokeWidth;
      canvas.freeDrawingBrush = brush;
    }

    // For eraser, use a white brush
    if (currentTool === "eraser") {
      canvas.isDrawingMode = true;
      const eraserBrush = new PencilBrush(canvas);
      eraserBrush.color = "#ffffff"; // White color to "erase"
      eraserBrush.width = toolOptions.strokeWidth * 3; // Larger width for eraser
      canvas.freeDrawingBrush = eraserBrush;
    }
  }, [currentTool, toolOptions]);

  // Drawing event handlers
  useEffect(() => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    const handleMouseDown = (event: any) => {
      // Close color picker when starting to draw
      setShowColorPicker(false);

      if (
        currentTool === "select" ||
        currentTool === "pen" ||
        currentTool === "eraser"
      )
        return;

      isDrawing.current = true;
      const pointer = canvas.getScenePoint(event.e);
      startPoint.current = { x: pointer.x, y: pointer.y };

      // Create shape based on current tool
      switch (currentTool) {
        case "rectangle":
          currentShape.current = new Rect({
            left: pointer.x,
            top: pointer.y,
            width: 0,
            height: 0,
            fill: "transparent",
            stroke: toolOptions.strokeColor,
            strokeWidth: toolOptions.strokeWidth,
          });
          canvas.add(currentShape.current);
          break;
        case "circle":
          currentShape.current = new Circle({
            left: pointer.x,
            top: pointer.y,
            radius: 0,
            fill: "transparent",
            stroke: toolOptions.strokeColor,
            strokeWidth: toolOptions.strokeWidth,
          });
          canvas.add(currentShape.current);
          break;
        case "line":
          currentShape.current = new Line(
            [pointer.x, pointer.y, pointer.x, pointer.y],
            {
              stroke: toolOptions.strokeColor,
              strokeWidth: toolOptions.strokeWidth,
            }
          );
          canvas.add(currentShape.current);
          break;
      }
    };

    const handleMouseMove = (event: any) => {
      if (!isDrawing.current || !currentShape.current || !startPoint.current)
        return;

      const pointer = canvas.getScenePoint(event.e);

      switch (currentTool) {
        case "rectangle":
          currentShape.current.set({
            width: Math.abs(pointer.x - startPoint.current.x),
            height: Math.abs(pointer.y - startPoint.current.y),
            left: Math.min(pointer.x, startPoint.current.x),
            top: Math.min(pointer.y, startPoint.current.y),
          });
          break;
        case "circle": {
          const radius =
            Math.sqrt(
              Math.pow(pointer.x - startPoint.current.x, 2) +
                Math.pow(pointer.y - startPoint.current.y, 2)
            ) / 2;
          currentShape.current.set({ radius });
          break;
        }
        case "line":
          currentShape.current.set({ x2: pointer.x, y2: pointer.y });
          break;
      }

      canvas.renderAll();
    };

    const handleMouseUp = () => {
      if (isDrawing.current && currentShape.current) {
        // Save to history
        addToHistory(JSON.stringify(canvas.toJSON()));
      }

      isDrawing.current = false;
      currentShape.current = null;
      startPoint.current = null;
    };

    // Listen to drawing completion for pen tool
    const handlePathCreated = () => {
      addToHistory(JSON.stringify(canvas.toJSON()));
    };

    canvas.on("mouse:down", handleMouseDown);
    canvas.on("mouse:move", handleMouseMove);
    canvas.on("mouse:up", handleMouseUp);
    canvas.on("path:created", handlePathCreated);

    return () => {
      canvas.off("mouse:down", handleMouseDown);
      canvas.off("mouse:move", handleMouseMove);
      canvas.off("mouse:up", handleMouseUp);
      canvas.off("path:created", handlePathCreated);
    };
  }, [currentTool, toolOptions, addToHistory, setShowColorPicker]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const canvas = fabricCanvasRef.current;
      if (!canvas) return;

      // Delete selected object
      if (e.key === "Delete" || e.key === "Backspace") {
        const activeObjects = canvas.getActiveObjects();
        if (activeObjects.length) {
          for (const obj of activeObjects) {
            canvas.remove(obj);
          }
          canvas.discardActiveObject();
          canvas.renderAll();
          addToHistory(JSON.stringify(canvas.toJSON()));
        }
      }
    };

    globalThis.addEventListener("keydown", handleKeyDown);
    return () => globalThis.removeEventListener("keydown", handleKeyDown);
  }, [addToHistory]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-white dark:bg-gray-900">
      <canvas ref={canvasRef} />
    </div>
  );
}
