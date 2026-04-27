/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Trophy, RefreshCcw, Gamepad2 } from "lucide-react";
import { Point, Direction, GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION, GAME_SPEED } from "../constants";

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const touchStartRef = useRef<{ x: number, y: number } | null>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (gameOver) return;
      
      switch (e.key) {
        case "ArrowUp":
          if (direction !== "DOWN") setDirection("UP");
          break;
        case "ArrowDown":
          if (direction !== "UP") setDirection("DOWN");
          break;
        case "ArrowLeft":
          if (direction !== "RIGHT") setDirection("LEFT");
          break;
        case "ArrowRight":
          if (direction !== "LEFT") setDirection("RIGHT");
          break;
        case " ":
          setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [direction, gameOver]);

  // Touch controls
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const deltaX = e.changedTouches[0].clientX - touchStartRef.current.x;
    const deltaY = e.changedTouches[0].clientY - touchStartRef.current.y;
    
    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX > 0 && direction !== "LEFT") setDirection("RIGHT");
      else if (deltaX < 0 && direction !== "RIGHT") setDirection("LEFT");
    } else {
      if (deltaY > 0 && direction !== "UP") setDirection("DOWN");
      else if (deltaY < 0 && direction !== "DOWN") setDirection("UP");
    }
    touchStartRef.current = null;
  };

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = { ...prevSnake[0] };
        
        switch (direction) {
          case "UP": head.y -= 1; break;
          case "DOWN": head.y += 1; break;
          case "LEFT": head.x -= 1; break;
          case "RIGHT": head.x += 1; break;
        }

        // Check wall collision
        if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
          setGameOver(true);
          return prevSnake;
        }

        // Check self collision
        if (prevSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [head, ...prevSnake];

        // Check food collision
        if (head.x === food.x && head.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const interval = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(interval);
  }, [direction, food, generateFood, gameOver, isPaused]);

  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score, highScore]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;
    
    // Clear
    ctx.fillStyle = "#0c0c0e";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid lines (subtle)
    ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Food
    ctx.fillStyle = "#ff00ff";
    ctx.shadowBlur = 15;
    ctx.shadowColor = "#ff00ff";
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 2 - 4,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;

    // Snake
    snake.forEach((segment, i) => {
      const isHead = i === 0;
      ctx.fillStyle = isHead ? "#00ffff" : `rgba(0, 255, 255, ${1 - i / snake.length * 0.7})`;
      ctx.shadowBlur = isHead ? 20 : 10;
      ctx.shadowColor = "#00ffff";
      
      const padding = 2;
      ctx.fillRect(
        segment.x * cellSize + padding,
        segment.y * cellSize + padding,
        cellSize - padding * 2,
        cellSize - padding * 2
      );
    });
    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div className="relative flex flex-col items-center gap-6 p-4">
      <div className="w-full flex justify-between items-center bg-zinc-900/50 p-4 rounded-xl border border-white/5 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Score</span>
            <span className="text-2xl font-mono text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">
              {score.toString().padStart(4, "0")}
            </span>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold flex items-center gap-1">
              <Trophy className="w-2.5 h-2.5" /> High Score
            </span>
            <span className="text-xl font-mono text-fuchsia-500 drop-shadow-[0_0_8px_rgba(217,70,239,0.5)]">
              {highScore.toString().padStart(4, "0")}
            </span>
          </div>
        </div>
      </div>

      <div 
        className="relative group rounded-xl overflow-hidden border-2 border-zinc-800 shadow-[0_0_30px_rgba(0,0,0,0.5)]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <canvas 
          ref={canvasRef} 
          width={400} 
          height={400}
          className="max-w-full aspect-square"
        />
        
        <AnimatePresence>
          {(isPaused && !gameOver) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex flex-col items-center justify-center gap-4"
            >
              <Gamepad2 className="w-12 h-12 text-cyan-400 animate-pulse" />
              <button 
                onClick={() => setIsPaused(false)}
                className="px-8 py-3 bg-cyan-500 text-black font-bold uppercase tracking-widest rounded-lg hover:bg-cyan-400 transition-colors shadow-[0_0_20px_rgba(6,182,212,0.4)]"
              >
                Resume
              </button>
              <p className="text-zinc-400 text-xs mt-2 italic font-mono">Press SPACE to play</p>
            </motion.div>
          )}

          {gameOver && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center gap-6"
            >
              <div className="text-center space-y-2">
                <h2 className="text-5xl font-black text-white italic tracking-tighter uppercase line-through decoration-fuchsia-500 underline-offset-8">
                  Game Over
                </h2>
                <p className="text-zinc-400 font-mono">Final Score: {score}</p>
              </div>
              <button 
                onClick={resetGame}
                className="flex items-center gap-2 px-8 py-3 bg-fuchsia-600 text-white font-bold uppercase tracking-widest rounded-lg hover:bg-fuchsia-500 transition-colors shadow-[0_0_20px_rgba(192,38,211,0.4)]"
              >
                <RefreshCcw className="w-5 h-5" /> Try Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-3 gap-2 w-full max-w-[200px] md:hidden">
        <div />
        <button onClick={() => direction !== "DOWN" && setDirection("UP")} className="p-4 bg-zinc-800 rounded-lg"><div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-bottom-[15px] border-b-cyan-400 mx-auto" /></button>
        <div />
        <button onClick={() => direction !== "RIGHT" && setDirection("LEFT")} className="p-4 bg-zinc-800 rounded-lg"><div className="w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-right-[15px] border-r-cyan-400 mx-auto" /></button>
        <button onClick={() => direction !== "UP" && setDirection("DOWN")} className="p-4 bg-zinc-800 rounded-lg"><div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-top-[15px] border-t-cyan-400 mx-auto" /></button>
        <button onClick={() => direction !== "LEFT" && setDirection("RIGHT")} className="p-4 bg-zinc-800 rounded-lg"><div className="w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-left-[15px] border-l-cyan-400 mx-auto" /></button>
      </div>
    </div>
  );
}
