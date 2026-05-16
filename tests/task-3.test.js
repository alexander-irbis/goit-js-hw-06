import { describe, expect, it } from 'vitest';
import { StringBuilder } from '../js/task-3.js';

describe('StringBuilder', () => {
  it('creates a string builder object without public value property', () => {
    const builder = new StringBuilder('.');

    expect(builder).toBeInstanceOf(StringBuilder);
    expect(builder.value).toBeUndefined();
  });

  it('returns initial value', () => {
    const builder = new StringBuilder('.');

    expect(builder.getValue()).toBe('.');
  });

  it('pads value at the start', () => {
    const builder = new StringBuilder('.');

    builder.padStart('^');

    expect(builder.getValue()).toBe('^.');
  });

  it('pads value at the end', () => {
    const builder = new StringBuilder('^.');

    builder.padEnd('^');

    expect(builder.getValue()).toBe('^.^');
  });

  it('pads value at both sides', () => {
    const builder = new StringBuilder('^.^');

    builder.padBoth('=');

    expect(builder.getValue()).toBe('=^.^=');
  });
});
