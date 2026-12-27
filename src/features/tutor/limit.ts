import { getSetting, setSetting } from '../../data/repositories/settings';

// ChatGPT usage limits (owner decisions 2026-12-27, docs/06-ai-tutor.md), per device (pupils
// share tablets, so switching profiles does not reset them):
//   - at most 5 calls in any 10 minutes (stops bursts);
//   - at most 40 calls per calendar day, device time, reset at midnight (caps daily cost).
// Every call that is sent counts, answered or not, because OpenAI bills it either way.

export const REMOTE_LIMIT = 5;
export const REMOTE_WINDOW_MS = 10 * 60 * 1000;
export const DAILY_LIMIT = 40;

const KEY = 'tutorRemoteCalls';
const DAY_KEY = 'tutorRemoteDay';

export type LimitStore = {
  read(): number[];
  write(times: number[]): void;
};

/** app_state on the device (shared by every profile). */
export const settingsLimitStore: LimitStore = {
  read() {
    try {
      const parsed = JSON.parse(getSetting(KEY) ?? '[]');
      return Array.isArray(parsed)
        ? parsed.filter(n => typeof n === 'number')
        : [];
    } catch {
      return [];
    }
  },
  write(times) {
    setSetting(KEY, JSON.stringify(times));
  },
};

export type DayCount = { day: string; count: number };

export type DayStore = {
  read(): DayCount | null;
  write(value: DayCount): void;
};

export const settingsDayStore: DayStore = {
  read() {
    try {
      const parsed = JSON.parse(getSetting(DAY_KEY) ?? 'null');
      return parsed &&
        typeof parsed.day === 'string' &&
        typeof parsed.count === 'number'
        ? parsed
        : null;
    } catch {
      return null;
    }
  },
  write(value) {
    setSetting(DAY_KEY, JSON.stringify(value));
  },
};

/** The device's local calendar day, e.g. "2026-12-27". */
export function localDay(now: number): string {
  const d = new Date(now);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export type LimitCheck =
  | { ok: true }
  | { ok: false; reason: 'burst'; waitMs: number }
  | { ok: false; reason: 'daily' };

export class RemoteLimiter {
  constructor(
    private readonly store: LimitStore = settingsLimitStore,
    private readonly limit: number = REMOTE_LIMIT,
    private readonly windowMs: number = REMOTE_WINDOW_MS,
    private readonly dayStore: DayStore = settingsDayStore,
    private readonly dailyLimit: number = DAILY_LIMIT,
  ) {}

  /** Calls already made today (a stored count from another day counts as 0). */
  private today(now: number): number {
    const stored = this.dayStore.read();
    return stored?.day === localDay(now) ? stored.count : 0;
  }

  /** Whether a call may be made now, and if not, which limit stops it. */
  check(now: number = Date.now()): LimitCheck {
    if (this.today(now) >= this.dailyLimit)
      return { ok: false, reason: 'daily' };
    const waitMs = this.waitMs(now);
    return waitMs > 0 ? { ok: false, reason: 'burst', waitMs } : { ok: true };
  }

  private recent(now: number): number[] {
    // A clock set backwards would keep future stamps forever; drop those too.
    return this.store
      .read()
      .filter(t => t > now - this.windowMs && t <= now)
      .sort((a, b) => a - b);
  }

  /** 0 when a call may be made now, otherwise milliseconds until the next free slot. */
  waitMs(now: number = Date.now()): number {
    const times = this.recent(now);
    if (times.length < this.limit) return 0;
    return times[times.length - this.limit] + this.windowMs - now;
  }

  /** Records a call that is about to be sent. */
  record(now: number = Date.now()): void {
    const times = this.recent(now);
    times.push(now);
    this.store.write(times.slice(-this.limit));
    this.dayStore.write({ day: localDay(now), count: this.today(now) + 1 });
  }
}
