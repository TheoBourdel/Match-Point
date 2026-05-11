/**
 * Event emitter minimaliste.
 * Permet à la logique du jeu d'émettre des événements consommés par l'UI,
 * sans dépendance directe entre les deux.
 */
export class EventBus {
  constructor() {
    this._listeners = new Map();
  }

  on(event, handler) {
    if (!this._listeners.has(event)) {
      this._listeners.set(event, new Set());
    }
    this._listeners.get(event).add(handler);
    return () => this.off(event, handler);
  }

  off(event, handler) {
    this._listeners.get(event)?.delete(handler);
  }

  emit(event, payload) {
    const handlers = this._listeners.get(event);
    if (!handlers) return;
    for (const handler of handlers) {
      handler(payload);
    }
  }
}

/**
 * Liste centralisée des événements du jeu (auto-documentation).
 */
export const EVENTS = {
  GAME_STARTED: "game:started",
  GAME_ENDED: "game:ended",
  TIMER_TICK: "timer:tick",
  SCORE_CHANGED: "score:changed",
  COMBO_CHANGED: "combo:changed",
  STATS_CHANGED: "stats:changed",
  PLAYER_CHANGED: "player:changed",
  GRID_BUILT: "grid:built",
  CELL_CORRECT: "cell:correct",
  CELL_WRONG: "cell:wrong",
  LINE_CLEARED: "line:cleared",
  ROW_REPLACED: "row:replaced",
  POINTS_AWARDED: "points:awarded",
};