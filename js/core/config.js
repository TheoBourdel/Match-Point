/**
 * Configuration globale du jeu.
 * Tous les paramètres ajustables sont centralisés ici.
 */
export const CONFIG = {
  // Durée d'une partie en secondes
  GAME_DURATION: 90,

  // Scoring
  POINTS_CORRECT: 100,
  POINTS_WRONG: -50,
  POINTS_LINE_CLEAR: 500,

  // Combo
  COMBO_MAX: 9,

  // Grille
  GRID_SIZE: 3,

  // Animation (ms)
  DELAY_AFTER_CORRECT: 250,
  DELAY_AFTER_LINE_CLEAR: 650,
  DELAY_WRONG_FEEDBACK: 400,
  DELAY_PLAYER_TRANSITION: 200,

  // Historique des joueurs récents (pour éviter les répétitions)
  RECENT_PLAYERS_BUFFER: 6,

  // Seuil d'alerte timer (secondes)
  TIMER_WARNING_THRESHOLD: 10,
};

/**
 * Paliers de message de fin selon le score final.
 * Triés du plus élevé au plus bas.
 */
export const SCORE_TIERS = [
  { min: 5000, message: "Performance de champion. Tu joues le tableau final." },
  { min: 3000, message: "Solide. Tu mérites une wild card." },
  { min: 1500, message: "Pas mal — encore un peu d'entraînement." },
  { min: 0,    message: "Petit jeu, mais on revient plus fort." },
];