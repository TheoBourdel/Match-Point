import { EVENTS } from "../core/event-bus.js";

/**
 * Contrôle l'affichage des overlays (modale de départ, modale de fin)
 * et le câblage de leurs boutons "Commencer" / "Rejouer".
 */
export class OverlayView {
  /**
   * @param {{ start: HTMLElement, end: HTMLElement, startBtn: HTMLElement,
   *   restartBtn: HTMLElement, finalScore: HTMLElement, finalLines: HTMLElement,
   *   finalCorrect: HTMLElement, finalCombo: HTMLElement, finalMessage: HTMLElement }} elements
   * @param {import('../core/game.js').Game} game
   */
  constructor(elements, game) {
    this.el = elements;
    this.game = game;
    this._bind();
  }

  _bind() {
    this.el.startBtn.addEventListener("click", () => this._handleStart());
    this.el.restartBtn.addEventListener("click", () => this._handleStart());

    // Click sur le fond (backdrop) → démarre la partie. On vérifie que la cible
    // est bien l'overlay lui-même et pas un de ses enfants (la modale).
    this.el.start.addEventListener("click", (e) => {
      if (e.target === this.el.start) this._handleStart();
    });
    this.el.end.addEventListener("click", (e) => {
      if (e.target === this.el.end) this._handleStart();
    });

    // Touche Échap ou Entrée → démarre la partie si une modale est visible.
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" && e.key !== "Enter") return;
      const startVisible = !this.el.start.classList.contains("hidden");
      const endVisible = !this.el.end.classList.contains("hidden");
      if (startVisible || endVisible) this._handleStart();
    });

    this.game.on(EVENTS.GAME_STARTED, () => this._hideAll());
    this.game.on(EVENTS.GAME_ENDED, (payload) => this._showEnd(payload));
  }

  _handleStart() {
    this.game.start();
  }

  _hideAll() {
    this.el.start.classList.add("hidden");
    this.el.end.classList.add("hidden");
  }

  _showEnd({ score, lines, correctCount, maxCombo, finalMessage }) {
    this.el.finalScore.textContent = score;
    this.el.finalLines.textContent = lines;
    this.el.finalCorrect.textContent = correctCount;
    this.el.finalCombo.textContent = `×${maxCombo}`;
    this.el.finalMessage.textContent = finalMessage;
    this.el.end.classList.remove("hidden");
  }
}