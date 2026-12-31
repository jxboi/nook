import type { Drawing } from '../catalogue/types';
import type { Reader, Reading } from './types';

/** Stands in for a photo: what the pretend camera is pointed at. */
export interface Scene {
  id: string;
  drawing: Drawing | null;
}

export const scenes: Scene[] = [
  { id: 'umbrella', drawing: 'umbrella' },
  { id: 'charger', drawing: 'charger' },
  { id: 'tape', drawing: 'tape' },
  { id: 'empty', drawing: null },
];

const readings: Record<string, Reading> = {
  umbrella: { kind: 'item', candidate: { drawing: 'umbrella', name: 'Teal umbrella', maybe: [] } },
  charger: { kind: 'item', candidate: { drawing: 'charger', name: null, maybe: ['Laptop charger', 'Phone charger', 'Power adapter'] } },
  tape: { kind: 'item', candidate: { drawing: 'tape', name: 'Tape measure', maybe: [] } },
  empty: { kind: 'nothing' },
};

/** Scripted answers after a short wait. No picture, network or paid call. */
export function createFakeReader({ delay = 700, fails = false } = {}): Reader<Scene> {
  return {
    read: (scene, signal) =>
      new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          if (fails) reject(new Error('The fake reader was told to fail'));
          else resolve(readings[scene.id] ?? { kind: 'nothing' });
        }, delay);
        signal.addEventListener('abort', () => {
          clearTimeout(timer);
          reject(signal.reason);
        });
      }),
  };
}
