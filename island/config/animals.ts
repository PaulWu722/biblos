import type { SceneId } from './scenes';

export interface SpeciesConfig { id: string; name: string; scene: SceneId; /** Mutants only: the two parents. Born only from merging, never mutate again. */ parents?: [string, string]; }

// 24 species, 4 per scene (designstructure.md §3.2-3.7). Reused species in later scenes
// (donkey, sheep variants...) are listed once under the scene that introduces them.
export const SPECIES: SpeciesConfig[] = [
  { id: 'rabbit', name: '兔子', scene: 'eden' },
  { id: 'sheep', name: '羊', scene: 'eden' },
  { id: 'deer', name: '鹿', scene: 'eden' },
  { id: 'dove', name: '鴿子', scene: 'eden' },
  { id: 'elephant', name: '大象', scene: 'ark' },
  { id: 'giraffe', name: '長頸鹿', scene: 'ark' },
  { id: 'zebra', name: '斑馬', scene: 'ark' },
  { id: 'raven', name: '烏鴉', scene: 'ark' },
  { id: 'camel', name: '駱駝', scene: 'wilderness' },
  { id: 'donkey', name: '驢', scene: 'wilderness' },
  { id: 'quail', name: '鵪鶉', scene: 'wilderness' },
  { id: 'ibex', name: '野山羊', scene: 'wilderness' },
  { id: 'lamb', name: '羔羊', scene: 'bethlehem' },
  { id: 'sheepdog', name: '牧羊犬', scene: 'bethlehem' },
  { id: 'ox', name: '牛', scene: 'bethlehem' },
  { id: 'donkeyBlue', name: '小驢', scene: 'bethlehem' },
  { id: 'fish', name: '魚群', scene: 'galilee' },
  { id: 'seagull', name: '海鷗', scene: 'galilee' },
  { id: 'sheepCream', name: '奶油羊', scene: 'galilee' },
  { id: 'sparrow', name: '麻雀', scene: 'galilee' },
  { id: 'lion', name: '獅子', scene: 'jerusalem' },
  { id: 'lambGlow', name: '光羔羊', scene: 'jerusalem' },
  { id: 'leopard', name: '豹', scene: 'jerusalem' },
  { id: 'eagle', name: '鷹', scene: 'jerusalem' },
];
// Mutants: two different Lv3 species of the same island merge into one (6 per island).
export const HYBRIDS: SpeciesConfig[] = [
  { id: 'rabbit_sheep', name: '綿兔', scene: 'eden', parents: ['rabbit', 'sheep'] },
  { id: 'rabbit_deer', name: '鹿角兔', scene: 'eden', parents: ['rabbit', 'deer'] },
  { id: 'rabbit_dove', name: '飛兔', scene: 'eden', parents: ['rabbit', 'dove'] },
  { id: 'sheep_deer', name: '鹿角羊', scene: 'eden', parents: ['sheep', 'deer'] },
  { id: 'sheep_dove', name: '雲翼羊', scene: 'eden', parents: ['sheep', 'dove'] },
  { id: 'deer_dove', name: '翼鹿', scene: 'eden', parents: ['deer', 'dove'] },
  { id: 'elephant_giraffe', name: '長頸象', scene: 'ark', parents: ['elephant', 'giraffe'] },
  { id: 'elephant_zebra', name: '斑紋象', scene: 'ark', parents: ['elephant', 'zebra'] },
  { id: 'elephant_raven', name: '鴉翼象', scene: 'ark', parents: ['elephant', 'raven'] },
  { id: 'giraffe_zebra', name: '斑紋長頸鹿', scene: 'ark', parents: ['giraffe', 'zebra'] },
  { id: 'giraffe_raven', name: '鴉翼長頸鹿', scene: 'ark', parents: ['giraffe', 'raven'] },
  { id: 'zebra_raven', name: '黑翼斑馬', scene: 'ark', parents: ['zebra', 'raven'] },
  { id: 'camel_donkey', name: '駝驢', scene: 'wilderness', parents: ['camel', 'donkey'] },
  { id: 'camel_quail', name: '鶉駝', scene: 'wilderness', parents: ['camel', 'quail'] },
  { id: 'camel_ibex', name: '角駝', scene: 'wilderness', parents: ['camel', 'ibex'] },
  { id: 'donkey_quail', name: '羽驢', scene: 'wilderness', parents: ['donkey', 'quail'] },
  { id: 'donkey_ibex', name: '角驢', scene: 'wilderness', parents: ['donkey', 'ibex'] },
  { id: 'quail_ibex', name: '角鶉', scene: 'wilderness', parents: ['quail', 'ibex'] },
  { id: 'lamb_sheepdog', name: '羊毛犬', scene: 'bethlehem', parents: ['lamb', 'sheepdog'] },
  { id: 'lamb_ox', name: '綿牛', scene: 'bethlehem', parents: ['lamb', 'ox'] },
  { id: 'lamb_donkeyBlue', name: '綿驢', scene: 'bethlehem', parents: ['lamb', 'donkeyBlue'] },
  { id: 'sheepdog_ox', name: '角犬', scene: 'bethlehem', parents: ['sheepdog', 'ox'] },
  { id: 'sheepdog_donkeyBlue', name: '驢耳犬', scene: 'bethlehem', parents: ['sheepdog', 'donkeyBlue'] },
  { id: 'ox_donkeyBlue', name: '牛驢', scene: 'bethlehem', parents: ['ox', 'donkeyBlue'] },
  { id: 'fish_seagull', name: '魚鷗', scene: 'galilee', parents: ['fish', 'seagull'] },
  { id: 'fish_sheepCream', name: '綿魚', scene: 'galilee', parents: ['fish', 'sheepCream'] },
  { id: 'fish_sparrow', name: '雀魚', scene: 'galilee', parents: ['fish', 'sparrow'] },
  { id: 'seagull_sheepCream', name: '鷗羊', scene: 'galilee', parents: ['seagull', 'sheepCream'] },
  { id: 'seagull_sparrow', name: '雀鷗', scene: 'galilee', parents: ['seagull', 'sparrow'] },
  { id: 'sheepCream_sparrow', name: '雀羊', scene: 'galilee', parents: ['sheepCream', 'sparrow'] },
  { id: 'lion_lambGlow', name: '獅羊', scene: 'jerusalem', parents: ['lion', 'lambGlow'] },
  { id: 'lion_leopard', name: '斑獅', scene: 'jerusalem', parents: ['lion', 'leopard'] },
  { id: 'lion_eagle', name: '鷹獅', scene: 'jerusalem', parents: ['lion', 'eagle'] },
  { id: 'lambGlow_leopard', name: '豹羊', scene: 'jerusalem', parents: ['lambGlow', 'leopard'] },
  { id: 'lambGlow_eagle', name: '翼羊', scene: 'jerusalem', parents: ['lambGlow', 'eagle'] },
  { id: 'leopard_eagle', name: '翼豹', scene: 'jerusalem', parents: ['leopard', 'eagle'] },
];
export const hybridOf = (a: string, b: string): SpeciesConfig | undefined =>
  HYBRIDS.find((h) => h.parents!.includes(a) && h.parents!.includes(b) && a !== b);
export const speciesById = (id: string): SpeciesConfig => {
  const s = SPECIES.find((x) => x.id === id) ?? HYBRIDS.find((x) => x.id === id);
  if (!s) throw new Error(`unknown species ${id}`);
  return s;
};
export const speciesOfScene = (scene: SceneId): SpeciesConfig[] => SPECIES.filter((s) => s.scene === scene);
