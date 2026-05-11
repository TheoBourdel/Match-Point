import { CONFIG, SCORE_TIERS } from "./config.js";

/**
 * Gère le score, le combo et les compteurs de stats.
 */
export class Scoreboard {
  constructor() {
    this.reset();
  }

  reset() {
    this.score = 0;
    this.combo = 1;
    this.maxCombo = 1;
    this.correctCount = 0;
    this.lines = 0;
  }

  /**
   * Crédite des points pour une bonne réponse (combo appliqué).
   * @returns {number} le nombre de points effectivement crédités.
   */
  awardCorrect() {
    const points = CONFIG.POINTS_CORRECT * this.combo;
    this.score = Math.max(0, this.score + points);
    this.correctCount += 1;
    this.combo = Math.min(this.combo + 1, CONFIG.COMBO_MAX);
    this.maxCombo = Math.max(this.maxCombo, this.combo);
    return points;
  }

  /**
   * Pénalise une mauvaise réponse.
   * @returns {number} la pénalité (négative).
   */
  penalizeWrong() {
    this.score = Math.max(0, this.score + CONFIG.POINTS_WRONG);
    this.combo = 1;
    return CONFIG.POINTS_WRONG;
  }

  /**
   * Crédite le bonus de complétion de ligne.
   * @returns {number} le bonus.
   */
  awardLineClear() {
    this.score = Math.max(0, this.score + CONFIG.POINTS_LINE_CLEAR);
    this.lines += 1;
    return CONFIG.POINTS_LINE_CLEAR;
  }

  /**
   * Renvoie le message correspondant au score final.
   */
  getFinalMessage() {
    return SCORE_TIERS.find((tier) => this.score >= tier.min)?.message ?? "";
  }

  /**
   * Snapshot des stats actuelles (utile pour l'UI).
   */
  snapshot() {
    return {
      score: this.score,
      combo: this.combo,
      maxCombo: this.maxCombo,
      correctCount: this.correctCount,
      lines: this.lines,
    };
  }
}