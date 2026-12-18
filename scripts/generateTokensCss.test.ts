import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { generateTokensCss, parseTokensJson } from './generateTokensCss.ts';

const rootDir = resolve(import.meta.dirname, '..');

describe('generateTokensCss', () => {
  it('matches the committed tokens.css for the current tokens.json', () => {
    const raw: unknown = JSON.parse(
      readFileSync(resolve(rootDir, 'docs/design/system/tokens.json'), 'utf-8'),
    );
    const tokens = parseTokensJson(raw);
    const committedCss = readFileSync(
      resolve(rootDir, 'src/styles/tokens.css'),
      'utf-8',
    );

    expect(generateTokensCss(tokens)).toBe(committedCss);
  });

  it('rejects a tokens.json missing an expected field', () => {
    expect(() => parseTokensJson({ color: { tokens: [] } })).toThrow();
  });
});
