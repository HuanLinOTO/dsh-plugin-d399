/**
 * Mini-game bundle entry: registers all 100+ catalog games with the
 * d399Games service. The catalog is a static array, so registration is
 * O(N) in plugin setup and each entry's dispose is collected for teardown.
 *
 * @module @dsh-external/dsh-d399/client/games/mini
 */
import type { D399GamesService } from '../../registry.ts'
import { MINI_CATALOG } from './catalog.ts'

/** Register every game in the mini catalog; returns a disposer that removes all. */
export function registerMiniGames(registry: D399GamesService): () => void {
  const disposers: Array<() => void> = MINI_CATALOG.map(game => registry.register(game))
  return () => { for (const d of disposers) d() }
}

export { MINI_CATALOG } from './catalog.ts'
