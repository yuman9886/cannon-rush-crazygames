// Shared ad bridge.
// AD_MODE 'crazygames' routes rewarded/midgame ads through the CrazyGames SDK v3 when it is available
// ('crazygames' or 'local' environment). With no SDK (plain local dev) rewarded ads fall back to the
// 3s simulated modal (#adSimModal); midgame ads are silently skipped.
import { cgRequestAd, isCgSdkActive } from './crazySdk';

export type AdPlacement = 'gem_refill' | 'battle_revive' | 'double_gold' | 'shop_ruby' | 'daily_checkin_2x';

export const AD_MODE = 'crazygames' as 'crazygames' | 'simulated' | 'disabled';
export const AD_SIM_DURATION_SEC = 3;
export const AD_REWARD_ENABLED = AD_MODE !== 'disabled';

export interface AdRewardResult {
  rewarded: boolean;
  reason?: 'completed' | 'dismissed' | 'disabled' | 'busy' | 'unavailable';
}

/** Battle/audio hooks wired by main.ts: pause + mute on ad start, restore on ad end. */
export interface AdLifecycleHooks {
  onAdStart?: () => void;
  onAdEnd?: () => void;
  onAdUnavailable?: () => void;
}

let lifecycle: AdLifecycleHooks = {};

export function setAdLifecycleHooks(h: AdLifecycleHooks): void {
  lifecycle = h;
}

const PLACEMENT_COPY: Record<AdPlacement, { title: string; msg: string }> = {
  gem_refill: { title: '💎 Refill Power Gems', msg: '💎 Preparing a full Power Gem refill…' },
  battle_revive: { title: '🔄 Revive', msg: '🔄 Preparing your revive…' },
  double_gold: { title: '2× Gold', msg: 'Preparing 2× loot…' },
  shop_ruby: { title: 'Free Royal Rubies', msg: 'Preparing your free Royal Rubies…' },
  daily_checkin_2x: { title: '2× Daily Reward', msg: 'Preparing your 2× daily reward…' },
};

let adBusy = false;

function runSimulatedAd(placement: AdPlacement): Promise<AdRewardResult> {
  const modal = document.getElementById('adSimModal');
  const titleEl = document.getElementById('adSimTitle');
  const msgEl = document.getElementById('adSimMsg');
  const countEl = document.getElementById('adSimCount');
  const barEl = document.getElementById('adSimBar');
  const cancelBtn = document.getElementById('btnAdSimCancel');
  if (!modal) return Promise.resolve({ rewarded: true, reason: 'completed' });
  const copy = PLACEMENT_COPY[placement];
  if (titleEl) titleEl.textContent = copy.title;
  if (msgEl) msgEl.textContent = copy.msg;
  if (countEl) countEl.textContent = `${AD_SIM_DURATION_SEC}s`;
  if (barEl) barEl.style.width = '0%';
  modal.classList.remove('hidden');

  return new Promise<AdRewardResult>((resolve) => {
    const startAt = performance.now();
    const totalMs = AD_SIM_DURATION_SEC * 1000;
    let timer = 0;
    let doneTimer = 0;
    const cleanup = (): void => {
      window.clearInterval(timer);
      window.clearTimeout(doneTimer);
      cancelBtn?.removeEventListener('click', onCancel);
      modal.classList.add('hidden');
    };
    const onCancel = (e: Event): void => {
      e.stopPropagation();
      cleanup();
      resolve({ rewarded: false, reason: 'dismissed' });
    };
    cancelBtn?.addEventListener('click', onCancel);
    timer = window.setInterval(() => {
      const elapsed = performance.now() - startAt;
      const pct = Math.min(100, (elapsed / totalMs) * 100);
      if (barEl) barEl.style.width = `${pct.toFixed(1)}%`;
      if (elapsed >= totalMs) {
        window.clearInterval(timer);
        if (countEl) countEl.textContent = '✅ Reward granted!';
        doneTimer = window.setTimeout(() => {
          cleanup();
          resolve({ rewarded: true, reason: 'completed' });
        }, 350);
        return;
      }
      if (countEl) countEl.textContent = `${Math.max(1, Math.ceil((totalMs - elapsed) / 1000))}s`;
    }, 100);
  });
}

async function runSdkAd(type: 'rewarded' | 'midgame'): Promise<{ ok: boolean; reason: string }> {
  return cgRequestAd(type, {
    onStart: () => lifecycle.onAdStart?.(),
    onEnd: () => lifecycle.onAdEnd?.(),
  });
}

export async function requestRewardedAd(placement: AdPlacement, _devSim?: boolean): Promise<AdRewardResult> {
  if (adBusy) return { rewarded: false, reason: 'busy' };
  if (AD_MODE === 'disabled' && !_devSim) return { rewarded: false, reason: 'disabled' };
  adBusy = true;
  try {
    if (AD_MODE === 'crazygames' && isCgSdkActive()) {
      const res = await runSdkAd('rewarded');
      // adError (no fill, AdBlock, cancelled): restore state and never grant the reward.
      if (res.ok) return { rewarded: true, reason: 'completed' };
      lifecycle.onAdUnavailable?.();
      return { rewarded: false, reason: 'unavailable' };
    }
    // Pure local test environment without the SDK: simulated placeholder modal.
    return await runSimulatedAd(placement);
  } finally {
    adBusy = false;
  }
}

// Midgame ads are conservative: only from ST 4+, only on the "Next stage" button after a win
// (never after a declined revive), and at most once per cooldown window. Failures pass silently.
export const MIDGAME_MIN_STAGE = 4;
const MIDGAME_COOLDOWN_MS = 3 * 60_000;
let lastMidgameAt = 0;

export async function requestMidgameAd(clearedStage: number): Promise<void> {
  if (AD_MODE !== 'crazygames' || !isCgSdkActive()) return;
  if (clearedStage < MIDGAME_MIN_STAGE || adBusy) return;
  const now = Date.now();
  if (now - lastMidgameAt < MIDGAME_COOLDOWN_MS) return;
  lastMidgameAt = now;
  adBusy = true;
  try {
    await runSdkAd('midgame');
  } catch {
    // swallow: game flow must never stall on an ad
  } finally {
    adBusy = false;
  }
}
