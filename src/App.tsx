/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import SnakeGame from "./components/SnakeGame";
import MusicPlayer from "./components/MusicPlayer";
import { Music, Gamepad2, Sparkles } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 selection:bg-cyan-500/30 overflow-x-hidden font-sans">
      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-900/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-fuchsia-900/20 blur-[120px] rounded-full animate-pulse [animation-delay:2s]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 contrast-150 brightness-150" />
      </div>

      <main className="relative max-w-6xl mx-auto px-4 py-8 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Header Section */}
        <section className="lg:col-span-12 mb-8">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-8"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-cyan-400 overflow-hidden">
                <Sparkles className="w-4 h-4 animate-bounce" />
                <span className="text-[10px] uppercase tracking-[0.3em] font-black">AI Powered Rhythm</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-black italic tracking-tighter uppercase bg-gradient-to-r from-white via-white/80 to-zinc-500 bg-clip-text text-transparent">
                Neon Rhythm <span className="text-cyan-500">Snake</span>
              </h1>
            </div>
            <div className="flex items-center gap-6 text-zinc-500 text-xs font-mono uppercase tracking-widest bg-zinc-900/50 p-3 rounded-lg border border-white/5 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <Music className="w-3.5 h-3.5 text-fuchsia-500" />
                <span>Lo-Fi Beats</span>
              </div>
              <div className="flex items-center gap-2">
                <Gamepad2 className="w-3.5 h-3.5 text-cyan-500" />
                <span>8-Bit Souls</span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Game Area */}
        <section className="lg:col-span-7 xl:col-span-8 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="w-full max-w-[500px]"
          >
             <SnakeGame />
          </motion.div>
        </section>

        {/* Side Panel: Music & Info */}
        <section className="lg:col-span-5 xl:col-span-4 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                <Music className="w-4 h-4" /> Now Playing
              </h2>
              <MusicPlayer />
            </div>

            <div className="bg-zinc-900/40 p-6 rounded-2xl border border-white/5 backdrop-blur-md space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400">Controls</h3>
              <div className="grid grid-cols-1 gap-3">
                <div className="flex items-center justify-between p-3 bg-black/40 rounded-xl border border-white/5">
                  <span className="text-sm text-zinc-400">Move Snake</span>
                  <div className="flex gap-1">
                    <kbd className="px-2 py-1 bg-zinc-800 rounded border border-white/10 text-xs font-mono text-cyan-400">↑</kbd>
                    <kbd className="px-2 py-1 bg-zinc-800 rounded border border-white/10 text-xs font-mono text-cyan-400">↓</kbd>
                    <kbd className="px-2 py-1 bg-zinc-800 rounded border border-white/10 text-xs font-mono text-cyan-400">←</kbd>
                    <kbd className="px-2 py-1 bg-zinc-800 rounded border border-white/10 text-xs font-mono text-cyan-400">→</kbd>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-black/40 rounded-xl border border-white/5">
                  <span className="text-sm text-zinc-400">Pause Game</span>
                  <kbd className="px-4 py-1 bg-zinc-800 rounded border border-white/10 text-xs font-mono text-fuchsia-400 uppercase">Space</kbd>
                </div>
              </div>
            </div>
            
            <footer className="text-center md:text-left pt-8">
              <p className="text-[10px] text-zinc-600 uppercase tracking-widest font-mono">
                System: Established 2026 // Neon Rhythm Engine v1.0.4
              </p>
            </footer>
          </motion.div>
        </section>
      </main>
    </div>
  );
}

