import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { generateTokensCss, parseTokensJson } from './generateTokensCss.ts';

const rootDir = resolve(import.meta.dirname, '..');
const tokensJsonPath = resolve(rootDir, 'docs/design/system/tokens.json');
const tokensCssPath = resolve(rootDir, 'src/styles/tokens.css');

const raw: unknown = JSON.parse(readFileSync(tokensJsonPath, 'utf-8'));
const tokens = parseTokensJson(raw);

writeFileSync(tokensCssPath, generateTokensCss(tokens));
