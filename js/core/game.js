import { CONFIG } from "./config.js";
import { EventBus, EVENTS } from "./event-bus.js";
import { Grid } from "./grid.js";
import { PlayerSelector } from "./player-selector.js";
import { Scoreboard } from "./scoreboard.js";
import { Timer } from "./timer.js";

/**
 * Orchestrateur central du jeu.
 *
 * Responsabilités :
 *   - tient l'état du jeu (en cours / arrêté)
 *   - traite les inputs utilisateur (click sur une cellule)
 *   - délègue à Grid / Scoreboard / Timer / PlayerSelector
 *   - émet des événements consommés par l'UI (aucune référence au DOM ici)
 */
export class Game {
  constructor() {
    this.bus = new EventBus();
    this.grid = new Grid();
    this.scoreboard = new Scoreboard();
    this.playerSelector = new PlayerSelector();
    this.timer = new Timer({
      onTick: (remaining) => this.bus.emit(EVENTS.TIMER_TICK, { remaining }),
      onExpire: () => this.end(),
    });

    this.running = false;
    this.currentPlayer = null;
    this._pendingTransition = false;
  }

  /**
   * Souscription publique aux événements du jeu.
   */
  on(event, handler) {
    return this.bus.on(event, handler);
  }

  // --------------------------------------------------------------
  // Cycle de vie
  // --------------------------------------------------------------

  start() {
    this.running = true;
    this._pendingTransition = false;
    this.scoreboard.reset();
    this.playerSelector.reset();
    this.grid.build();

    this.bus.emit(EVENTS.GAME_STARTED);
    this.bus.emit(EVENTS.GRID_BUILT, { cells: this.grid.cells });
    this._emitStats();
    this._pickNextPlayer();
    this.timer.start();
  }

  end() {
    this.running = false;
    this.timer.stop();
    this.bus.emit(EVENTS.GAME_ENDED, {
      ...this.scoreboard.snapshot(),
      finalMessage: this.scoreboard.getFinalMessage(),
    });
  }

  // --------------------------------------------------------------
  // Input : clic sur une cellule
  // --------------------------------------------------------------

  /**
   * @param {number} index - position de la cellule cliquée (0..8)
   */
  handleCellClick(index) {
    if (!this.running || this._pendingTransition) return;
    const cell = this.grid.getCell(index);
    if (!cell || cell.status !== "idle" || !this.currentPlayer) return;

    const isCorrect = this.currentPlayer.traits.includes(cell.attribute);
    if (isCorrect) {
      this._handleCorrect(index);
    } else {
      this._handleWrong(index);
    }
  }

  // --------------------------------------------------------------
  // Internes
  // --------------------------------------------------------------

  _handleCorrect(index) {
    this.grid.markCorrect(index);
    const points = this.scoreboard.awardCorrect();
    this.bus.emit(EVENTS.CELL_CORRECT, { index, points });
    this.bus.emit(EVENTS.POINTS_AWARDED, { points, index });
    this._emitStats();

    const fullLines = this.grid.findFullLines();
    const hasLineCleared = fullLines.length > 0;

    if (hasLineCleared) {
      this._handleLineClears(fullLines);
    }

    // Passage au joueur suivant (avec délai pour laisser l'anim se jouer).
    const delay = hasLineCleared
      ? CONFIG.DELAY_AFTER_LINE_CLEAR
      : CONFIG.DELAY_AFTER_CORRECT;

    this._pendingTransition = true;
    setTimeout(() => {
      this._pendingTransition = false;
      if (this.running) this._pickNextPlayer();
    }, delay);
  }

  _handleWrong(index) {
    const penalty = this.scoreboard.penalizeWrong();
    this.bus.emit(EVENTS.CELL_WRONG, { index, points: penalty });
    this.bus.emit(EVENTS.POINTS_AWARDED, { points: penalty, index });
    this._emitStats();
  }

  _handleLineClears(rowIndices) {
    for (const row of rowIndices) {
      const bonus = this.scoreboard.awardLineClear();
      this.bus.emit(EVENTS.LINE_CLEARED, { row, bonus });
    }
    this._emitStats();

    // Le replacement effectif des cases se fait après l'animation,
    // mais la donnée est mise à jour tout de suite pour rester cohérente.
    setTimeout(() => {
      for (const row of rowIndices) {
        const newCells = this.grid.replaceRow(row);
        this.bus.emit(EVENTS.ROW_REPLACED, { row, cells: newCells });
      }
    }, CONFIG.DELAY_AFTER_LINE_CLEAR - 50);
  }

  _pickNextPlayer() {
    const available = this.grid.getIdleAttributes();
    this.currentPlayer = this.playerSelector.next(available);
    this.bus.emit(EVENTS.PLAYER_CHANGED, { player: this.currentPlayer });
  }

  _emitStats() {
    this.bus.emit(EVENTS.STATS_CHANGED, this.scoreboard.snapshot());
  }
}