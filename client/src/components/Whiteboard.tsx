import { useEffect, useRef, useState } from 'react';
import { Pencil, Eraser, Square, Circle, Type, Trash2, Download, Undo, Redo, Palette } from 'lucide-react';
import { getSocket } from '../hooks/useSocket';
import { useRoomStore } from '../store/roomStore';
import './Whiteboard.css';

export default function Whiteboard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState<'pen' | 'eraser' | 'rectangle' | 'circle' | 'text'>('pen');
  const [color, setColor] = useState('#0ea5e9');
  const [lineWidth, setLineWidth] = useState(3);
  const [history, setHistory] = useState<ImageData[]>([]);
  const [historyStep, setHistoryStep] = useState(-1);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const startPos = useRef({ x: 0, y: 0 });
  const { currentRoom } = useRoomStore();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const context = canvas.getContext('2d');
    if (!context) return;

    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.strokeStyle = color;
    context.lineWidth = lineWidth;
    contextRef.current = context;

    // Save initial state
    saveToHistory();

    // Socket listeners for collaborative drawing
    const socket = getSocket();
    socket?.on('draw', (data: any) => {
      if (data.roomId === currentRoom?.id) {
        drawFromSocket(data);
      }
    });

    socket?.on('clear_board', (data: any) => {
      if (data.roomId === currentRoom?.id) {
        clearCanvas();
      }
    });

    return () => {
      socket?.off('draw');
      socket?.off('clear_board');
    };
  }, [currentRoom?.id]);

  useEffect(() => {
    if (contextRef.current) {
      contextRef.current.strokeStyle = tool === 'eraser' ? '#1a1a2e' : color;
      contextRef.current.lineWidth = tool === 'eraser' ? lineWidth * 3 : lineWidth;
    }
  }, [color, lineWidth, tool]);

  const saveToHistory = () => {
    const canvas = canvasRef.current;
    const context = contextRef.current;
    if (!canvas || !context) return;

    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    const newHistory = history.slice(0, historyStep + 1);
    newHistory.push(imageData);
    setHistory(newHistory);
    setHistoryStep(newHistory.length - 1);
  };

  const undo = () => {
    if (historyStep > 0) {
      const canvas = canvasRef.current;
      const context = contextRef.current;
      if (!canvas || !context) return;

      const newStep = historyStep - 1;
      context.putImageData(history[newStep], 0, 0);
      setHistoryStep(newStep);
    }
  };

  const redo = () => {
    if (historyStep < history.length - 1) {
      const canvas = canvasRef.current;
      const context = contextRef.current;
      if (!canvas || !context) return;

      const newStep = historyStep + 1;
      context.putImageData(history[newStep], 0, 0);
      setHistoryStep(newStep);
    }
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    startPos.current = { x, y };
    setIsDrawing(true);

    if (tool === 'pen' || tool === 'eraser') {
      contextRef.current?.beginPath();
      contextRef.current?.moveTo(x, y);
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    const context = contextRef.current;
    if (!canvas || !context) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (tool === 'pen' || tool === 'eraser') {
      context.lineTo(x, y);
      context.stroke();

      // Emit to socket for collaboration
      const socket = getSocket();
      socket?.emit('draw', {
        roomId: currentRoom?.id,
        tool,
        color,
        lineWidth,
        from: startPos.current,
        to: { x, y }
      });

      startPos.current = { x, y };
    }
  };

  const stopDrawing = () => {
    if (isDrawing) {
      if (tool === 'rectangle' || tool === 'circle') {
        // Shape drawing logic would go here
      }

      saveToHistory();
      setIsDrawing(false);
    }
  };

  const drawFromSocket = (data: any) => {
    const context = contextRef.current;
    if (!context) return;

    const prevStroke = context.strokeStyle;
    const prevWidth = context.lineWidth;

    context.strokeStyle = data.tool === 'eraser' ? '#1a1a2e' : data.color;
    context.lineWidth = data.tool === 'eraser' ? data.lineWidth * 3 : data.lineWidth;

    context.beginPath();
    context.moveTo(data.from.x, data.from.y);
    context.lineTo(data.to.x, data.to.y);
    context.stroke();

    context.strokeStyle = prevStroke;
    context.lineWidth = prevWidth;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const context = contextRef.current;
    if (!canvas || !context) return;

    context.clearRect(0, 0, canvas.width, canvas.height);
    saveToHistory();

    const socket = getSocket();
    socket?.emit('clear_board', { roomId: currentRoom?.id });
  };

  const downloadCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = 'whiteboard.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  const colors = ['#0ea5e9', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#000000', '#ffffff'];

  return (
    <div className="whiteboard-container">
      <div className="whiteboard-toolbar">
        <div className="tool-group">
          <button
            className={`tool-btn ${tool === 'pen' ? 'active' : ''}`}
            onClick={() => setTool('pen')}
            title="Pen"
          >
            <Pencil size={20} />
          </button>
          <button
            className={`tool-btn ${tool === 'eraser' ? 'active' : ''}`}
            onClick={() => setTool('eraser')}
            title="Eraser"
          >
            <Eraser size={20} />
          </button>
          <button
            className={`tool-btn ${tool === 'rectangle' ? 'active' : ''}`}
            onClick={() => setTool('rectangle')}
            title="Rectangle"
          >
            <Square size={20} />
          </button>
          <button
            className={`tool-btn ${tool === 'circle' ? 'active' : ''}`}
            onClick={() => setTool('circle')}
            title="Circle"
          >
            <Circle size={20} />
          </button>
          <button
            className={`tool-btn ${tool === 'text' ? 'active' : ''}`}
            onClick={() => setTool('text')}
            title="Text"
          >
            <Type size={20} />
          </button>
        </div>

        <div className="tool-group">
          <div className="color-picker">
            <Palette size={18} />
            <div className="colors-grid">
              {colors.map((c) => (
                <button
                  key={c}
                  className={`color-btn ${color === c ? 'active' : ''}`}
                  style={{ background: c }}
                  onClick={() => setColor(c)}
                />
              ))}
            </div>
          </div>
          <input
            type="range"
            min="1"
            max="20"
            value={lineWidth}
            onChange={(e) => setLineWidth(Number(e.target.value))}
            className="width-slider"
            title="Line Width"
          />
        </div>

        <div className="tool-group">
          <button className="tool-btn" onClick={undo} disabled={historyStep <= 0} title="Undo">
            <Undo size={20} />
          </button>
          <button className="tool-btn" onClick={redo} disabled={historyStep >= history.length - 1} title="Redo">
            <Redo size={20} />
          </button>
          <button className="tool-btn" onClick={clearCanvas} title="Clear">
            <Trash2 size={20} />
          </button>
          <button className="tool-btn" onClick={downloadCanvas} title="Download">
            <Download size={20} />
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        className="whiteboard-canvas"
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
      />
    </div>
  );
}
