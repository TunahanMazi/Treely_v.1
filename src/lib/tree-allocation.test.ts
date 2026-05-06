// ═══════════════════════════════════════════
// Treely — Tree Allocation Property-Based Tests
// Feature: treely-gamified-platform
// ═══════════════════════════════════════════

import { describe, it, expect } from 'vitest'
import * as fc from 'fast-check'
import { selectTreeForPackage, allocateCapacity } from './tree-allocation'
import type { Tree } from './types'

fc.configureGlobal({ numRuns: 100 })

// Helper: arbitrary tree generator
const treeArb = fc.record({
  id: fc.uuid(),
  location: fc.string({ minLength: 3, maxLength: 30 }),
  total_capacity_kg: fc.constantFrom(120),
  available_capacity_kg: fc.integer({ min: 0, max: 120 }),
  status: fc.constantFrom('active' as const),
  created_at: fc.constant(new Date().toISOString()),
})

describe('Tree Allocation Properties', () => {
  // ── Property 7: Ağaç kapasitesi hiçbir zaman negatife düşmez ──
  // For any tree and sequential package assignments,
  // available_capacity_kg must never go below 0.
  // Validates: Requirements 3.3, 10.2
  it('Property 7: Tree capacity never goes negative', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: 120 }),
        fc.array(fc.constantFrom(15, 30, 45), { minLength: 0, maxLength: 10 }),
        (initialCapacity, allocations) => {
          const tree: Tree = {
            id: 'test-tree',
            location: 'Dörtyol',
            total_capacity_kg: 120,
            available_capacity_kg: initialCapacity,
            status: 'active',
            created_at: new Date().toISOString(),
          }

          let currentTree = tree
          for (const amount of allocations) {
            if (currentTree.available_capacity_kg >= amount) {
              currentTree = allocateCapacity(currentTree, amount)
            }
            // Capacity must never be negative
            expect(currentTree.available_capacity_kg).toBeGreaterThanOrEqual(0)
          }
        }
      )
    )
  })

  // ── Property 11: Ağaç atama algoritması en yüksek kapasiteyi seçer ──
  // For any tree list and required capacity, selectTreeForPackage()
  // must select the tree with the highest available_capacity_kg
  // among eligible trees.
  // Validates: Requirements 3.7
  it('Property 11: Tree allocation selects highest capacity', () => {
    fc.assert(
      fc.property(
        fc.array(treeArb, { minLength: 1, maxLength: 10 }),
        fc.constantFrom(15, 30, 45),
        (trees, requiredCapacity) => {
          const selected = selectTreeForPackage(trees, requiredCapacity)

          // Get eligible trees
          const eligible = trees.filter(
            (t) => t.status === 'active' && t.available_capacity_kg >= requiredCapacity
          )

          if (eligible.length === 0) {
            expect(selected).toBeNull()
          } else {
            expect(selected).not.toBeNull()
            // Selected tree must have the highest available capacity
            const maxCapacity = Math.max(...eligible.map((t) => t.available_capacity_kg))
            expect(selected!.available_capacity_kg).toBe(maxCapacity)
          }
        }
      )
    )
  })
})

describe('Tree Allocation Unit Tests', () => {
  const makeTrees = (capacities: number[]): Tree[] =>
    capacities.map((cap, i) => ({
      id: `tree-${i}`,
      location: 'Dörtyol',
      total_capacity_kg: 120,
      available_capacity_kg: cap,
      status: 'active' as const,
      created_at: new Date().toISOString(),
    }))

  it('selects tree with highest capacity', () => {
    const trees = makeTrees([30, 90, 45, 60])
    const selected = selectTreeForPackage(trees, 15)
    expect(selected?.available_capacity_kg).toBe(90)
  })

  it('returns null when no tree has enough capacity', () => {
    const trees = makeTrees([10, 5, 0])
    const selected = selectTreeForPackage(trees, 15)
    expect(selected).toBeNull()
  })

  it('ignores inactive trees', () => {
    const trees: Tree[] = [
      { id: 't1', location: 'A', total_capacity_kg: 120, available_capacity_kg: 100, status: 'inactive', created_at: '' },
      { id: 't2', location: 'B', total_capacity_kg: 120, available_capacity_kg: 50, status: 'active', created_at: '' },
    ]
    const selected = selectTreeForPackage(trees, 15)
    expect(selected?.id).toBe('t2')
  })

  it('allocateCapacity throws on insufficient capacity', () => {
    const tree = makeTrees([10])[0]
    expect(() => allocateCapacity(tree, 15)).toThrow('Ağaç kapasitesi yetersiz')
  })

  it('allocateCapacity reduces capacity correctly', () => {
    const tree = makeTrees([60])[0]
    const updated = allocateCapacity(tree, 15)
    expect(updated.available_capacity_kg).toBe(45)
  })
})
