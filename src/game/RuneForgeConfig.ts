/**
 * Elder Futhark Runic Enchantment Forge Configuration
 * Sacred Norse runes carved onto Viking weapons to unleash elemental combat powers.
 */

export type RuneId = 'thurisaz' | 'isa' | 'sowilo' | 'algiz' | 'fehu' | 'raidho';

export interface RuneDefinition {
  id: RuneId;
  name: string;
  runeChar: string; // Elder Futhark Unicode glyph
  translation: string;
  element: 'Lightning' | 'Frost' | 'Sunfire' | 'Sanctuary' | 'Bullion' | 'Tempest';
  colorHex: string;
  glowRgba: string;
  lore: string;
  bonusTitle: string;
  bonusDetail: string;
  particleColor: string;
  silverCost: number;
}

export const ELDER_FUTHARK_RUNES: RuneDefinition[] = [
  {
    id: 'thurisaz',
    name: 'Thurisaz',
    runeChar: 'ᚦ',
    translation: "Thor's Thorn",
    element: 'Lightning',
    colorHex: '#38bdf8',
    glowRgba: 'rgba(56, 189, 248, 0.45)',
    lore: "Carved with the fury of Thor's tempest, channeling crackling lightning arcs across the battlefield.",
    bonusTitle: 'Chain Thunder (+35% AoE Spark)',
    bonusDetail: 'Primary strikes trigger chain lightning that leaps to up to 3 nearby foes.',
    particleColor: '#0284c7',
    silverCost: 400,
  },
  {
    id: 'isa',
    name: 'Isa',
    runeChar: 'ᛁ',
    translation: 'Primordial Ice',
    element: 'Frost',
    colorHex: '#67e8f9',
    glowRgba: 'rgba(103, 232, 249, 0.45)',
    lore: 'Forged from the frozen glaciers of Niflheim, chilling enemy blood and shattering bone.',
    bonusTitle: 'Glacial Freeze (Slow & Stun)',
    bonusDetail: 'Slows hit enemy movement speed by 45% and has a 20% chance to freeze foes solid in ice.',
    particleColor: '#a5f3fc',
    silverCost: 450,
  },
  {
    id: 'sowilo',
    name: 'Sowilo',
    runeChar: 'ᛋ',
    translation: 'Sun Wheel Flame',
    element: 'Sunfire',
    colorHex: '#f97316',
    glowRgba: 'rgba(249, 115, 22, 0.45)',
    lore: "Imbued with the solar fire of Sol's burning chariot, setting blades alight with holy blaze.",
    bonusTitle: 'Solar Immolation (+30 Burn DoT)',
    bonusDetail: 'Strikes ignite target for 3 seconds of continuous burning fire damage.',
    particleColor: '#fb923c',
    silverCost: 500,
  },
  {
    id: 'algiz',
    name: 'Algiz',
    runeChar: 'ᛉ',
    translation: 'Elk Sedge Ward',
    element: 'Sanctuary',
    colorHex: '#a855f7',
    glowRgba: 'rgba(168, 85, 247, 0.45)',
    lore: "The protective ward of Heimdall's shield, warding off death blows and deflecting kinetic blasts.",
    bonusTitle: 'Aegis Ward (35% Damage Shield)',
    bonusDetail: 'Blocking grants an ethereal runic dome that absorbs 35% damage and deflects arrows.',
    particleColor: '#c084fc',
    silverCost: 550,
  },
  {
    id: 'fehu',
    name: 'Fehu',
    runeChar: 'ᚠ',
    translation: "Freyja's Bullion",
    element: 'Bullion',
    colorHex: '#facc15',
    glowRgba: 'rgba(250, 204, 21, 0.45)',
    lore: 'Blessed by Freyja, goddess of fertility and gold, transmuting vanquished foes into sparkling silver.',
    bonusTitle: 'Gilded Bounty (+60% Silver Drops)',
    bonusDetail: 'Enemies slain drop extra silver bullion coin fountains & double valor honor.',
    particleColor: '#fde047',
    silverCost: 350,
  },
  {
    id: 'raidho',
    name: 'Raidho',
    runeChar: 'ᚱ',
    translation: 'Wanderer\'s Ride',
    element: 'Tempest',
    colorHex: '#10b981',
    glowRgba: 'rgba(16, 185, 129, 0.45)',
    lore: 'The traveler rune of Odin the Wanderer, blessing the warrior with unyielding stride and gale wind.',
    bonusTitle: 'Tempest Wind (+25% Move & Leap)',
    bonusDetail: 'Grants +25% sprint speed, longer leap distance, and a glowing green wind trail.',
    particleColor: '#34d399',
    silverCost: 380,
  },
];
