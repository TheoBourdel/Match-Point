import { PLAYERS } from "../data/players.js";
import { CONFIG } from "./config.js";
import { pickRandom } from "./utils.js";

/**
 * Sélectionne le prochain joueur à proposer.
 * Stratégie :
 *  1. Exclut les joueurs vus dans les N derniers tirages.
 *  2. Priorise les joueurs ayant au moins un trait correspondant
 *     à une cellule encore disponible de la grille.
 *  3. Fallback aléatoire si rien ne matche.
 */
export class PlayerSelector {
  constructor(players = PLAYERS, bufferSize = CONFIG.RECENT_PLAYERS_BUFFER) {
    this.players = players;
    this.bufferSize = bufferSize;
    this.recent = [];
  }

  reset() {
    this.recent = [];
  }

  /**
   * @param {string[]} availableAttributes - attributs des cases idle
   * @returns {{name: string, traits: string[]}}
   */
  next(availableAttributes) {
    let pool = this.players.filter((p) => !this.recent.includes(p.name));
    if (pool.length === 0) {
      this.recent = [];
      pool = this.players;
    }

    const matching = pool.filter((p) =>
      p.traits.some((t) => availableAttributes.includes(t))
    );

    const chosen = matching.length > 0 ? pickRandom(matching) : pickRandom(pool);

    this.recent.push(chosen.name);
    if (this.recent.length > this.bufferSize) this.recent.shift();

    return chosen;
  }
}