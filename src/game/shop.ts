// Royal Shop catalog (0 KB cosmetics · specials · supplies)
// Must stay free of runtime imports (stages.ts imports values from here → avoid cycles)

export type CannonSkinId = 'default' | 'gold_dragon' | 'obsidian' | 'crystal_frost';
export type SoldierThemeId = 'default' | 'golden_guard' | 'dark_knight' | 'emerald_order';
export type ProfileFrameId = 'default' | 'royal_gold' | 'abyss_purple' | 'flame_crimson' | 'emerald_gale';

export interface CannonSkinDef {
  id: Exclude<CannonSkinId, 'default'>;
  name: string;
  cost: number;
  tint: number;
  ring: string;
}

export interface SoldierThemeDef {
  id: Exclude<SoldierThemeId, 'default'>;
  name: string;
  cost: number;
  tint: number;
}

export interface ProfileFrameDef {
  id: Exclude<ProfileFrameId, 'default'>;
  name: string;
  cost: number;
  title: string;
}

export const CANNON_SKINS: CannonSkinDef[] = [
  { id: 'gold_dragon', name: '🐉 Golden Dragon', cost: 300, tint: 0xfde047, ring: '#fde047' },
  { id: 'obsidian', name: '🔮 Obsidian Arcana', cost: 350, tint: 0xc084fc, ring: '#c084fc' },
  { id: 'crystal_frost', name: '❄️ Crystal Frost', cost: 400, tint: 0x67e8f9, ring: '#67e8f9' },
];

export const SOLDIER_THEMES: SoldierThemeDef[] = [
  { id: 'golden_guard', name: '👑 Golden Guard', cost: 350, tint: 0xfef08a },
  { id: 'dark_knight', name: '⚔️ Dark Knights', cost: 400, tint: 0xa78bfa },
  { id: 'emerald_order', name: '🌿 Emerald Order', cost: 450, tint: 0x6ee7b7 },
];

export const PROFILE_FRAMES: ProfileFrameDef[] = [
  { id: 'royal_gold', name: '👑 Golden Crown', cost: 200, title: 'Royal Commander' },
  { id: 'abyss_purple', name: '🔮 Abyss Lord', cost: 250, title: 'Titan Slayer' },
  { id: 'flame_crimson', name: '🔥 Eternal Flame', cost: 300, title: 'Siege Conqueror' },
  { id: 'emerald_gale', name: '🔱 Gale Knight', cost: 350, title: 'Gale Commander' },
];

export const CANNON_SKIN_IDS: CannonSkinId[] = ['default', ...CANNON_SKINS.map((d) => d.id)];
export const SOLDIER_THEME_IDS: SoldierThemeId[] = ['default', ...SOLDIER_THEMES.map((d) => d.id)];
export const PROFILE_FRAME_IDS: ProfileFrameId[] = ['default', ...PROFILE_FRAMES.map((d) => d.id)];

export const LANCER_RUBY_COST = 500;
export const BANNERMAN_RUBY_COST = 650;
export const SHOP_FREE_RUBY_AMT = 25;
export const SHOP_FREE_RUBY_DAILY_MAX = 3;
export const SHOP_GEM_REFILL_RUBY = 30;

export function getCannonSkin(id: CannonSkinId | undefined): CannonSkinDef | null {
  return CANNON_SKINS.find((d) => d.id === id) ?? null;
}

export function getSoldierTheme(id: SoldierThemeId | undefined): SoldierThemeDef | null {
  return SOLDIER_THEMES.find((d) => d.id === id) ?? null;
}

export function getProfileFrame(id: ProfileFrameId | undefined): ProfileFrameDef | null {
  return PROFILE_FRAMES.find((d) => d.id === id) ?? null;
}
