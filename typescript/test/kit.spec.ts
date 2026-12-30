import { describe, expect, it } from 'vitest';
import { scenario, scenarioIds, vectorInvoice, vectors, type VectorGroup } from './kit.ts';

// Checks the kit itself loads as the conformance tests will use it. The validator's own tests go beside it: each
// scenario gets its expect.local verdict, each case fails exactly its rule with its FBR code, each warning only warns.
describe('conformance kit', () => {
  it('has the 28 FBR sandbox scenarios', () => {
    const ids = scenarioIds();
    expect(ids).toHaveLength(28);
    expect(ids[0]).toBe('SN001');
    expect(ids.at(-1)).toBe('SN028');
  });

  it.each(scenarioIds())('%s names itself and has an invoice and a verdict', (id) => {
    const loaded = scenario(id);
    expect(loaded.id).toBe(id);
    expect(loaded.invoice['scenarioId']).toBe(id);
    expect(['valid', 'invalid']).toContain(loaded.expect.local);
    expect(Array.isArray(loaded.invoice['items'])).toBe(true);
  });

  it.each<VectorGroup>(['cases', 'warnings'])('every vector in %s applies to its base scenario', (group) => {
    const list = vectors(group);
    expect(list.length).toBeGreaterThan(0);
    for (const vector of list) {
      expect(vector.rule).toMatch(/^DI-(HDR|ITM)-\d{3}$/);
      expect(() => vectorInvoice(vector)).not.toThrow();
    }
  });

  it('applies a vector without changing its base scenario', () => {
    const vector = vectors('warnings').find((v) => v.id === 'tax-does-not-reconcile')!;
    const items = vectorInvoice(vector)['items'] as { salesTaxApplicable: number }[];
    expect(items[0]!.salesTaxApplicable).toBe(150);
    const baseItems = scenario('SN001').invoice['items'] as { salesTaxApplicable: number }[];
    expect(baseItems[0]!.salesTaxApplicable).toBe(180);
  });
});
