import { Game } from "./core/game.js";
import { GridView } from "../js/ui/grid-view.js";
import { HudView } from "./ui/hud-view.js";
import { OverlayView } from "./ui/overlay-view.js";
import { PointsPopup } from "./ui/points-popup.js";

/**
 * Point d'entrée : récupère les noeuds du DOM, instancie le jeu et ses vues.
 * Aucune logique métier ici, uniquement du câblage.
 */
function bootstrap() {
  const $ = (id) => document.getElementById(id);

  const game = new Game();

  const gridView = new GridView($("grid"), game);

  new HudView(
    {
      score: $("score"),
      timer: $("timer"),
      timerBlock: $("timer-block"),
      playerName: $("player-name"),
      lines: $("lines"),
      combo: $("combo"),
      correctCount: $("correct-count"),
    },
    game
  );

  new OverlayView(
    {
      start: $("start-overlay"),
      end: $("end-overlay"),
      startBtn: $("start-btn"),
      restartBtn: $("restart-btn"),
      finalScore: $("final-score"),
      finalLines: $("final-lines"),
      finalCorrect: $("final-correct"),
      finalCombo: $("final-combo"),
      finalMessage: $("final-message"),
    },
    game
  );

  new PointsPopup(game, gridView);
}

document.addEventListener("DOMContentLoaded", bootstrap);