// Loads the language-neutral conformance kit in ../kit, shared with the .NET SDK. Every SDK in this repository must
// give each scenario its expected verdict and catch each vector with its rule and FBR error code.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..', '..', 'kit');

export type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

export interface KitScenario {
  readonly id: string;
  readonly name: string;
  readonly verifiedLive: boolean;
  readonly expect: { readonly local: string; readonly fake: string };
  readonly invoice: Record<string, Json>;
}

export interface KitVector {
  readonly id: string;
  readonly base: string;
  readonly set: Readonly<Record<string, Json>>;
  readonly rule: string;
  readonly fbrErrorCode: string | null;
}

export type VectorGroup = 'cases' | 'warnings';

function readJson(...path: string[]): unknown {
  return JSON.parse(readFileSync(join(root, ...path), 'utf8'));
}

/** The scenario ids (SN001 ... SN028), in order. */
export function scenarioIds(): string[] {
  return readdirSync(join(root, 'scenarios'))
    .filter((name) => /^SN\d+\.json$/.test(name))
    .map((name) => name.slice(0, -'.json'.length))
    .sort();
}

/** One scenario, with a fresh copy of its invoice. */
export function scenario(id: string): KitScenario {
  return readJson('scenarios', `${id}.json`) as KitScenario;
}

/** The vectors of one group: `cases` must fail their rule, `warnings` must only warn. */
export function vectors(group: VectorGroup): KitVector[] {
  return (readJson('vectors', 'invalid.json') as Record<VectorGroup, KitVector[]>)[group];
}

/**
 * The vector's invoice: its base scenario's invoice with each `set` applied. A path is dot-separated, and a numeric
 * segment indexes an array (`items.0.rate`).
 */
export function vectorInvoice(vector: KitVector): Record<string, Json> {
  const invoice = scenario(vector.base).invoice;
  for (const [path, value] of Object.entries(vector.set)) {
    const segments = path.split('.');
    const last = segments.pop()!;
    let node: Json = invoice;
    for (const segment of segments) {
      node = child(node, segment, path);
    }
    if (Array.isArray(node)) {
      node[Number(last)] = value;
    } else if (node !== null && typeof node === 'object') {
      node[last] = value;
    } else {
      throw new Error(`Vector ${vector.id}: ${path} does not lead to an object or array`);
    }
  }
  return invoice;
}

function child(node: Json, segment: string, path: string): Json {
  const next = Array.isArray(node)
    ? node[Number(segment)]
    : node !== null && typeof node === 'object'
      ? node[segment]
      : undefined;
  if (next === undefined) {
    throw new Error(`${path}: no ${segment}`);
  }
  return next;
}
