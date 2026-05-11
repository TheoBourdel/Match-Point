import { EVENTS } from "../core/event-bus.js";

/**
 * Affiche des popups "+100" / "-50" qui flottent au-dessus de la case cliquée.
 * Dépend de GridView pour localiser la cellule visée.
 */
export class PointsPopup {
  /**
   * @param {import('../core/game.js').Game} game
   * @param {import('./grid-view.js').GridView} gridView
   */
  constructor(game, gridView) {
    this.game = game;
    this.gridView = gridView;
    this._bind();
  }

  _bind() {
    this.game.on(EVENTS.POINTS_AWARDED, ({ points, index }) => {
      if (points === 0) return;
      const el = this.gridView.getCellElement(index);
      if (!el) return;
      this._show(points, el);
    });
  }

  _show(points, anchorEl) {
    const rect = anchorEl.getBoundingClientRect();
    const popup = document.createElement("div");
    popup.className = "points-popup";
    popup.textContent = (points > 0 ? "+" : "") + points;
    if (points < 0) popup.style.color = "#e74c3c";
    popup.style.left = `${rect.left + rect.width / 2 - 30}px`;
    popup.style.top = `${rect.top + rect.height / 2 - 20}px`;
    document.body.appendChild(popup);
    setTimeout(() => popup.remove(), 1000);
  }
}