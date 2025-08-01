'use client';

import { useRef, useEffect } from 'react';

export function EditorCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      const container = canvas.parentElement;
      if (container) {
        canvas.width = container.clientWidth - 32; // Account for padding
        canvas.height = container.clientHeight - 32;
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Draw initial grid
    const drawGrid = () => {
      const gridSize = 20;
      ctx.strokeStyle = 'rgba(156, 163, 175, 0.2)';
      ctx.lineWidth = 1;

      for (let x = 0; x <= canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      for (let y = 0; y <= canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
    };

    // Draw welcome message
    const drawWelcome = () => {
      ctx.fillStyle = '#8B5CF6';
      ctx.font = '24px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        'Welcome to Snapify Editor',
        canvas.width / 2,
        canvas.height / 2 - 20
      );

      ctx.fillStyle = '#6B7280';
      ctx.font = '16px Inter, sans-serif';
      ctx.fillText(
        'Start creating by selecting a tool from the sidebar',
        canvas.width / 2,
        canvas.height / 2 + 20
      );
    };

    drawGrid();
    drawWelcome();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <div className="flex-1 flex flex-col bg-muted/20">
      {/* Canvas Toolbar */}
      <div className="h-12 border-b border-border/40 bg-background flex items-center px-4">
        <div className="flex items-center space-x-4">
          <span className="text-sm text-muted-foreground">Canvas: 1920 × 1080</span>
          <div className="h-4 w-px bg-border" />
          <span className="text-sm text-muted-foreground">Grid: 20px</span>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 overflow-hidden p-4">
        <div className="w-full h-full canvas-container flex items-center justify-center">
          <canvas
            ref={canvasRef}
            className="bg-background rounded-lg shadow-sm cursor-crosshair"
            style={{ maxWidth: '100%', maxHeight: '100%' }}
          />
        </div>
      </div>
    </div>
  );
}