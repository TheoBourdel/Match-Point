import { CONFIG } from "./config.js";

/**
 * Timer encapsulé. Notifie chaque seconde via les callbacks fournis.
 */
export class Timer {
  /**
   * @param {object} opts
   * @param {(remaining: number) => void} opts.onTick
   * @param {() => void} opts.onExpire
   * @param {number} [opts.duration]
   */
  constructor({ onTick, onExpire, duration = CONFIG.GAME_DURATION }) {
    this.onTick = onTick;
    this.onExpire = onExpire;
    this.duration = duration;
    this.remaining = duration;
    this._intervalId = null;
  }

  start() {
    this.stop();
    this.remaining = this.duration;
    this.onTick(this.remaining);
    this._intervalId = setInterval(() => this._tick(), 1000);
  }

  stop() {
    if (this._intervalId !== null) {
      clearInterval(this._intervalId);
      this._intervalId = null;
    }
  }

  _tick() {
    this.remaining -= 1;
    this.onTick(this.remaining);
    if (this.remaining <= 0) {
      this.stop();
      this.onExpire();
    }
  }
}