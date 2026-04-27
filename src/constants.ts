/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Track {
  id: string;
  title: string;
  artist: string;
  cover: string;
  duration: number;
}

export const TRACKS: Track[] = [
  {
    id: "1",
    title: "Cyber Pulse",
    artist: "Synth-One",
    cover: "https://picsum.photos/seed/cyber/400/400",
    duration: 184,
  },
  {
    id: "2",
    title: "Midnight Drive",
    artist: "RetroWave",
    cover: "https://picsum.photos/seed/drive/400/400",
    duration: 212,
  },
  {
    id: "3",
    title: "Neon Rain",
    artist: "Lofi-Ghost",
    cover: "https://picsum.photos/seed/rain/400/400",
    duration: 156,
  },
];

export type Point = { x: number; y: number };
export type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

export const GRID_SIZE = 20;
export const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
export const INITIAL_DIRECTION: Direction = "UP";
export const GAME_SPEED = 100; // ms
