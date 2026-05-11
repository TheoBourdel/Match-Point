import { ATTRIBUTES } from "../data/attributes.js";
import { CONFIG } from "./config.js";
import { shuffle, pickRandom } from "./utils.js";

/**
 * Modèle de la grille de jeu.
 * Aucune dépendance au DOM : c'est de la donnée pure.
 *
 * Chaque cellule a la forme { attribute: string, status: 'idle' | 'correct' }.
 */
export class Grid {
  constructor(size = CONFIG.GRID_SIZE) {
    this.size = size;
    this.cells = [];
  }

  /**
   * (Re)construit la grille avec des attributs aléatoires uniques.
   */
  build() {
    const attrs = shuffle(ATTRIBUTES).slice(0, this.size * this.size);
    this.cells = attrs.map((attribute) => ({ attribute, status: "idle" }));
  }

  getCell(index) {
    return this.cells[index];
  }

  /**
   * Renvoie l'ensemble des attributs encore présents (idle ou correct).
   */
  getUsedAttributes() {
    return new Set(this.cells.map((c) => c.attribute));
  }

  /**
   * Renvoie les attributs des cellules encore disponibles (status === idle).
   */
  getIdleAttributes() {
    return this.cells.filter((c) => c.status === "idle").map((c) => c.attribute);
  }

  /**
   * Marque une cellule comme correcte. Retourne true si l'opération a réussi.
   */
  markCorrect(index) {
    const cell = this.cells[index];
    if (!cell || cell.status !== "idle") return false;
    cell.status = "correct";
    return true;
  }

  /**
   * Renvoie les indices des lignes entièrement validées.
   */
  findFullLines() {
    const fullLines = [];
    for (let row = 0; row < this.size; row++) {
      const start = row * this.size;
      const allCorrect = Array.from({ length: this.size }, (_, i) =>
        this.cells[start + i].status === "correct"
      ).every(Boolean);
      if (allCorrect) fullLines.push(row);
    }
    return fullLines;
  }

  /**
   * Remplace une ligne par de nouveaux attributs (en évitant les doublons
   * avec les cellules restantes).
   */
  replaceRow(rowIndex) {
    const used = this.getUsedAttributes();
    // On retire les attributs de la ligne à remplacer (ils peuvent revenir ailleurs)
    const start = rowIndex * this.size;
    for (let i = 0; i < this.size; i++) {
      used.delete(this.cells[start + i].attribute);
    }

    const pool = ATTRIBUTES.filter((a) => !used.has(a));
    const fresh = shuffle(pool).slice(0, this.size);

    // Si le pool est trop petit (très improbable), on complète aléatoirement.
    while (fresh.length < this.size) {
      fresh.push(pickRandom(ATTRIBUTES));
    }

    const newCells = fresh.map((attribute) => ({ attribute, status: "idle" }));
    for (let i = 0; i < this.size; i++) {
      this.cells[start + i] = newCells[i];
    }
    return newCells;
  }
}