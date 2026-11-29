Make the MUTANT (突變) species of the "加利利海" scene: each one is a single new creature that clearly fuses the features of its two parent animals. Work only in `public/scenes/galilee/`; do not touch code or any other file, and do not change any existing PNG. Use your image generation / editing tool, always starting FROM the parents' existing sprites in this folder (`<parent>-2.png`, also `<parent>-1.png` for the baby) so the style stays identical: the same soft low-poly 3D look, colours, lighting, line quality and 3/4 side camera angle.

For each mutant below write two new transparent PNGs:
- `<id>-1.png` — **Lv1 幼崽 (baby)**: the mutant as a cute baby: big head, round soft body, short legs, big eyes. NO accessory.
- `<id>-2.png` — **Lv2 成長 (grown)**: the mature mutant, wearing BOTH parents' Lv2 accessories if they fit naturally (fish: gold-tinted fins, seagull: a tiny fish in its beak, sheepCream: a small bell on a collar, sparrow: a seed in its beak).
Every mutant faces LEFT (head on the left side of the image). It must read as one believable animal, not two animals glued together, and both parents must be recognisable at a glance. No gold halo, no ground, no shadow, no text. Crop tightly; about the same pixel height as the parents' sprites.

Mutants (id — name — parents — fusion idea):
- fish_seagull — 魚鷗 — fish + seagull — a seagull with shimmering fish scales on its body and a fish tail fin instead of tail feathers, flying
- fish_sheepCream — 綿魚 — fish + sheepCream — ONE single fish (not a school) with a fluffy cream wool coat on its back and a sheep face
- fish_sparrow — 雀魚 — fish + sparrow — ONE single fish (not a school) with small brown sparrow wings, flying
- seagull_sheepCream — 鷗羊 — seagull + sheepCream — a cream sheep with white-and-grey seagull wings and a seagull beak-coloured nose
- seagull_sparrow — 雀鷗 — seagull + sparrow — a chubby bird with a seagull head and wings and brown sparrow speckles, flying
- sheepCream_sparrow — 雀羊 — sheepCream + sparrow — a small cream sheep with little brown sparrow wings and sparrow speckles

Verify every PNG is RGBA with transparent corners (python3 PIL) and faces left. Report only: files written and anything you could not do.
