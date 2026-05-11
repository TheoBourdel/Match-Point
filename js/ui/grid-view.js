import { CONFIG } from "../core/config.js";
import { EVENTS } from "../core/event-bus.js";

/**
 * Vue de la grille : crée et met à jour les éléments DOM des cellules,
 * et transmet les clics au Game via le callback fourni.
 */
export class GridView {
  /**
   * @param {HTMLElement} root - conteneur .grid
   * @param {import('../core/game.js').Game} game
   */
  constructor(root, game) {
    this.root = root;
    this.game = game;
    this.cellElements = []; // index -> HTMLElement

    this._bind();
  }

  _bind() {
    this.game.on(EVENTS.GRID_BUILT, ({ cells }) => this.render(cells));
    this.game.on(EVENTS.CELL_CORRECT, ({ index }) => this._markCorrect(index));
    this.game.on(EVENTS.CELL_WRONG, ({ index }) => this._flashWrong(index));
    this.game.on(EVENTS.LINE_CLEARED, ({ row }) => this._animateLineClear(row));
    this.game.on(EVENTS.ROW_REPLACED, ({ row, cells }) =>
      this._replaceRow(row, cells)
    );
  }

  render(cells) {
    this.root.innerHTML = "";
    this.cellElements = cells.map((cell, index) =>
      this._createCellElement(cell, index)
    );
    this.cellElements.forEach((el) => this.root.appendChild(el));
  }

  _createCellElement(cell, index) {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "cell";
    el.textContent = cell.attribute;
    el.dataset.index = String(index);
    el.addEventListener("click", () => this.game.handleCellClick(index));
    return el;
  }

  _markCorrect(index) {
    this.cellElements[index]?.classList.add("correct");
  }

  _flashWrong(index) {
    const el = this.cellElements[index];
    if (!el) return;
    el.classList.add("wrong");
    setTimeout(() => el.classList.remove("wrong"), CONFIG.DELAY_WRONG_FEEDBACK);
  }

  _animateLineClear(row) {
    const start = row * CONFIG.GRID_SIZE;
    for (let i = 0; i < CONFIG.GRID_SIZE; i++) {
      this.cellElements[start + i]?.classList.add("line-clear");
    }
  }

  _replaceRow(row, newCells) {
    const start = row * CONFIG.GRID_SIZE;
    for (let i = 0; i < CONFIG.GRID_SIZE; i++) {
      const idx = start + i;
      const oldEl = this.cellElements[idx];
      const newEl = this._createCellElement(newCells[i], idx);
      newEl.classList.add("fade-in");
      this.cellElements[idx] = newEl;
      oldEl?.replaceWith(newEl);
    }
  }

  /**
   * Renvoie l'élément d'une cellule (utile pour les popups de points).
   */
  getCellElement(index) {
    return this.cellElements[index] ?? null;
  }
}