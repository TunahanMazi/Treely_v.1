// ═══════════════════════════════════════════
// Treely — Tree Allocation Algorithm
// ═══════════════════════════════════════════

import type { Tree } from './types'

/**
 * Selects the best tree for a package based on available capacity.
 * Picks the tree with the highest available_capacity_kg that can
 * accommodate the required capacity.
 *
 * Returns null if no tree has sufficient capacity.
 */
export function selectTreeForPackage(
  trees: Tree[],
  requiredCapacity: number
): Tree | null {
  // Filter trees that have enough available capacity and are active
  const eligible = trees.filter(
    (t) => t.status === 'active' && t.available_capacity_kg >= requiredCapacity
  )

  if (eligible.length === 0) return null

  // Sort by available_capacity_kg descending and pick the first
  eligible.sort((a, b) => b.available_capacity_kg - a.available_capacity_kg)

  return eligible[0]
}

/**
 * Simulates allocating capacity from a tree.
 * Returns a new tree object with reduced available_capacity_kg.
 * Throws if capacity would go negative.
 */
export function allocateCapacity(tree: Tree, amount: number): Tree {
  const newCapacity = tree.available_capacity_kg - amount
  if (newCapacity < 0) {
    throw new Error('Ağaç kapasitesi yetersiz')
  }
  return {
    ...tree,
    available_capacity_kg: newCapacity,
  }
}

/**
 * Releases capacity back to a tree (e.g., on cancellation).
 * Returns a new tree object with increased available_capacity_kg.
 */
export function releaseCapacity(tree: Tree, amount: number): Tree {
  const newCapacity = Math.min(
    tree.available_capacity_kg + amount,
    tree.total_capacity_kg
  )
  return {
    ...tree,
    available_capacity_kg: newCapacity,
  }
}
