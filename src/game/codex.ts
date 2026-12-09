export type CodexChipTone = 'is-buff' | 'is-warn' | 'is-gold' | 'is-mut';
export type CodexFieldTone = 'blue' | 'gold' | 'purple' | 'emerald' | 'danger';

export interface CodexBossDef {
  id: string;
  file: string;
  name: string;
  unlockStage: number;
  stageLabel: string;
  colossusTint?: boolean;
  chips: Array<{ text: string; tone: CodexChipTone }>;
}

export interface CodexModeDef {
  id: string;
  file: string;
  fallback: string;
  name: string;
  badge: string;
  desc: string;
  tone: CodexFieldTone;
}

export interface CodexGimmickDef {
  id: string;
  file: string;
  fallback: string;
  name: string;
  unlockStage: number;
  badge: string;
  desc: string;
  tone: CodexFieldTone;
}

export const CODEX_BOSSES: CodexBossDef[] = [
  {
    id: 'elite',
    file: 'elite.webp',
    name: '⚔️ Sweeper Elite',
    unlockStage: 4,
    stageLabel: 'ST 4+',
    chips: [
      { text: 'Frontal AoE sweep', tone: 'is-warn' },
      { text: 'Weak to Frost/Venom', tone: 'is-buff' },
      { text: 'Bonus gold on kill', tone: 'is-gold' },
    ],
  },
  {
    id: 'bomber',
    file: 'red-bomber.webp',
    name: '💣 Bomber Raider',
    unlockStage: 18,
    stageLabel: 'ST 18+',
    chips: [
      { text: 'Rushes heroes first', tone: 'is-warn' },
      { text: 'Kill while lit = dud', tone: 'is-buff' },
      { text: 'Blast: 50% base hero HP', tone: 'is-mut' },
    ],
  },
  {
    id: 'werewolf',
    file: 'red-werewolf.webp',
    name: '🐺 Werewolf (T5 Beast)',
    unlockStage: 40,
    stageLabel: 'ST 40+ / HP 100+',
    chips: [
      { text: 'Transforms at 100+ HP', tone: 'is-mut' },
      { text: 'Fast tank, +12% speed', tone: 'is-warn' },
      { text: '1.5× gold on kill', tone: 'is-gold' },
    ],
  },
  {
    id: 'giant',
    file: 'boss-giant.webp',
    name: '👹 Siege Giant',
    unlockStage: 1,
    stageLabel: 'ST 1+ (Mini-boss)',
    chips: [
      { text: 'High-HP frontal push', tone: 'is-warn' },
      { text: 'Focus multiplied fire', tone: 'is-buff' },
      { text: 'Hero Arena vanguard 1-2', tone: 'is-mut' },
    ],
  },
  {
    id: 'overlord',
    file: 'boss-overlord.webp',
    name: '👑 Abyss Overlord',
    unlockStage: 10,
    stageLabel: 'ST 10+ / Hard',
    chips: [
      { text: 'Fast movement', tone: 'is-warn' },
      { text: 'Archmage ×1.7 effective', tone: 'is-buff' },
      { text: 'Freeze stops its advance', tone: 'is-gold' },
    ],
  },
  {
    id: 'summoner',
    file: 'boss-summoner-walk.webp',
    name: '🔮 Void Summoner',
    unlockStage: 11,
    stageLabel: 'ST 11+',
    chips: [
      { text: 'Hurls elites to the front', tone: 'is-warn' },
      { text: 'Kill it to weaken summons', tone: 'is-gold' },
      { text: 'Snipe with Lancer/Lightning', tone: 'is-buff' },
    ],
  },
  {
    id: 'behemoth',
    file: 'boss-behemoth-walk.webp',
    name: '🌋 Lava Behemoth',
    unlockStage: 10,
    stageLabel: 'ST 10+',
    chips: [
      { text: 'Telegraphed ground slam', tone: 'is-warn' },
      { text: 'Weak ×1.25 after slam', tone: 'is-gold' },
      { text: 'Freeze delays wind-up', tone: 'is-buff' },
    ],
  },
  {
    id: 'colossus',
    file: 'boss-behemoth-walk.webp',
    name: '👁️ Abyss Colossus',
    unlockStage: 7,
    stageLabel: 'ST 7+ (every 7)',
    colossusTint: true,
    chips: [
      { text: 'Stationary throne boss', tone: 'is-mut' },
      { text: 'Weak ×1.5 for 5s after slam', tone: 'is-gold' },
      { text: 'A Triple Bomb · D Hero Shrine', tone: 'is-buff' },
    ],
  },
  {
    id: 'golem_mini',
    file: 'golem-mini.webp',
    name: '🗿 Mini Golem',
    unlockStage: 25,
    stageLabel: 'ST 25+ (Gate 25)',
    chips: [
      { text: 'Immune to knockback', tone: 'is-warn' },
      { text: '50% slow resist', tone: 'is-mut' },
      { text: 'Weak to Archmage/Venom', tone: 'is-buff' },
    ],
  },
  {
    id: 'golem',
    file: 'boss-golem-walk.webp',
    name: '🗿 Ancient Golem',
    unlockStage: 25,
    stageLabel: 'ST 25+ (every 25)',
    chips: [
      { text: 'Boulders block 5 lanes', tone: 'is-warn' },
      { text: 'Cracks ×1.35 for 3s after roll', tone: 'is-gold' },
      { text: 'Enrages at 50% HP · crush aura', tone: 'is-mut' },
    ],
  },
];

export const CODEX_MODES: CodexModeDef[] = [
  {
    id: 'std',
    file: 'icon-swords.webp',
    fallback: '⚔️',
    name: 'Frontline',
    badge: 'ST 1+',
    desc: 'Hold the waves, then wipe the rest · rotates 4 themes (Canyon, Battery, Bridge, Barrage)',
    tone: 'blue',
  },
  {
    id: 'siege',
    file: 'icon-mode-siege.webp',
    fallback: '🏰',
    name: 'Castle Siege',
    badge: 'Every 5',
    desc: 'Destroy the enemy castle to win · use A Catapult & D Ram',
    tone: 'gold',
  },
  {
    id: 'raid',
    file: 'icon-mode-raid.webp',
    fallback: '👑',
    name: 'Colossus Raid',
    badge: 'Every 7',
    desc: 'Slay the Abyss Colossus in 45s · A Triple Bomb · D Hero Shrine · weak ×1.5 after slam',
    tone: 'purple',
  },
  {
    id: 'hero',
    file: 'icon-mode-hero.webp',
    fallback: '🔱',
    name: 'Hero Arena',
    badge: 'Every 8',
    desc: 'Summon from 3 shrines (Paladin, Archmage, Lancer; max 8) · beat the 5-boss rush',
    tone: 'emerald',
  },
  {
    id: 'golem',
    file: 'icon-mode-golem.webp',
    fallback: '🗿',
    name: 'Ancient Golem',
    badge: 'Every 25',
    desc: '50s, 5-lane all-out war · A Turret · D Triple Bomb · E Hero Shrine · clear rubble',
    tone: 'gold',
  },
];

export const CODEX_GIMMICKS: CodexGimmickDef[] = [
  {
    id: 'moving',
    file: 'icon-gm-moving.webp',
    fallback: '⚠️',
    name: 'Hazard Banner',
    unlockStage: 6,
    badge: 'ST 6+',
    desc: 'Patrols the entrance · troops passing lose 1+ (more in later stages) · aim around it',
    tone: 'danger',
  },
  {
    id: 'cursed',
    file: 'icon-gm-cursed.webp',
    fallback: '💀',
    name: 'Cursed Banner',
    unlockStage: 11,
    badge: 'ST 11+',
    desc: 'Blocks a lane · purify it for a 4.5s golden x2 (moves if ignored)',
    tone: 'danger',
  },
  {
    id: 'goblin',
    file: 'icon-gm-goblin.webp',
    fallback: '💰',
    name: 'Gold Goblin',
    unlockStage: 16,
    badge: 'ST 16+',
    desc: 'Dashes past your cannon · kill it to deploy a hero + 7s Gold Fever',
    tone: 'gold',
  },
  {
    id: 'wind',
    file: 'icon-gm-wind.webp',
    fallback: '🌪️',
    name: 'Wind Zone',
    unlockStage: 21,
    badge: 'ST 21+',
    desc: 'Blue (+2 · HP +35% (min +2) · haste) / Red (÷2 · weaken · slow)',
    tone: 'blue',
  },
];
