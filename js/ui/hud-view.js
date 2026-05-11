import { CONFIG } from "../core/config.js";
import { EVENTS } from "../core/event-bus.js";
import { formatTime } from "../core/utils.js";

/**
 * Vue du HUD : header (score + timer), nom du joueur, barre de stats.
 */
export class HudView {
  /**
   * @param {{ score: HTMLElement, timer: HTMLElement, timerBlock: HTMLElement,
   *   playerName: HTMLElement, lines: HTMLElement, combo: HTMLElement,
   *   correctCount: HTMLElement }} elements
   * @param {import('../core/game.js').Game} game
   */
  constructor(elements, game) {
    this.el = elements;
    this.game = game;
    this._bind();
  }

  _bind() {
    this.game.on(EVENTS.GAME_STARTED, () => this._onGameStarted());
    this.game.on(EVENTS.TIMER_TICK, ({ remaining }) => this._updateTimer(remaining));
    this.game.on(EVENTS.STATS_CHANGED, (stats) => this._updateStats(stats));
    this.game.on(EVENTS.PLAYER_CHANGED, ({ player }) =>
      this._setPlayer(player.name)
    );
  }

  _onGameStarted() {
    this.el.timerBlock.classList.remove("warning");
    this.el.timer.textContent = formatTime(CONFIG.GAME_DURATION);
  }

  _updateTimer(remaining) {
    this.el.timer.textContent = formatTime(Math.max(0, remaining));
    if (remaining <= CONFIG.TIMER_WARNING_THRESHOLD) {
      this.el.timerBlock.classList.add("warning");
    }
  }

  _updateStats({ score, combo, correctCount, lines }) {
    this.el.score.textContent = score;
    this.el.lines.textContent = lines;
    this.el.combo.textContent = `×${combo}`;
    this.el.correctCount.textContent = correctCount;
  }

  _setPlayer(name) {
    this.el.playerName.classList.add("changing");
    setTimeout(() => {
      this.el.playerName.textContent = name;
      this.el.playerName.classList.remove("changing");
    }, CONFIG.DELAY_PLAYER_TRANSITION);
  }
}