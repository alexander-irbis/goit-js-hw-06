import { describe, expect, it } from 'vitest';
import { Storage } from '../js/task-2.js';

describe('Storage', () => {
  it('creates a storage object without public items property', () => {
    const storage = new Storage(['Nanitoids', 'Prolonger', 'Antigravitator']);

    expect(storage).toBeInstanceOf(Storage);
    expect(storage.items).toBeUndefined();
  });

  it('returns initial items', () => {
    const storage = new Storage(['Nanitoids', 'Prolonger', 'Antigravitator']);

    expect(storage.getItems()).toEqual([
      'Nanitoids',
      'Prolonger',
      'Antigravitator',
    ]);
  });

  it('adds a new item', () => {
    const storage = new Storage(['Nanitoids', 'Prolonger', 'Antigravitator']);

    storage.addItem('Droid');

    expect(storage.getItems()).toEqual([
      'Nanitoids',
      'Prolonger',
      'Antigravitator',
      'Droid',
    ]);
  });

  it('removes an item', () => {
    const storage = new Storage([
      'Nanitoids',
      'Prolonger',
      'Antigravitator',
      'Droid',
    ]);

    storage.removeItem('Prolonger');

    expect(storage.getItems()).toEqual([
      'Nanitoids',
      'Antigravitator',
      'Droid',
    ]);
  });
});
