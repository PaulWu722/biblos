Make the MUTANT (突變) species of the "伊甸園" scene: each one is a single new creature that clearly fuses the features of its two parent animals. Work only in `public/scenes/eden/`; do not touch code or any other file, and do not change any existing PNG. Use your image generation / editing tool, always starting FROM the parents' existing sprites in this folder (`<parent>-2.png`, also `<parent>-1.png` for the baby) so the style stays identical: the same soft low-poly 3D look, colours, lighting, line quality and 3/4 side camera angle.

For each mutant below write two new transparent PNGs:
- `<id>-1.png` — **Lv1 幼崽 (baby)**: the mutant as a cute baby: big head, round soft body, short legs, big eyes. NO accessory.
- `<id>-2.png` — **Lv2 成長 (grown)**: the mature mutant, wearing BOTH parents' Lv2 accessories if they fit naturally (rabbit: small flower crown, sheep: small bell on a collar, deer: small flower on one antler, dove: olive branch in its beak).
Every mutant faces LEFT (like `deer-2.png`). It must read as one believable animal, not two animals glued together, and both parents must be recognisable at a glance. No gold halo, no ground, no shadow, no text. Crop tightly; about the same pixel height as the parents' sprites.

Mutants (id — name — parents — fusion idea):
- rabbit_sheep — 綿兔 — rabbit + sheep — a rabbit with long pink-lined ears and a fluffy cream wool coat and wool puff tail
- rabbit_deer — 鹿角兔 — rabbit + deer — a rabbit body and long ears with small deer antlers and tan coat with white deer spots
- rabbit_dove — 飛兔 — rabbit + dove — a white rabbit with small white dove wings on its back and feathered tail
- sheep_deer — 鹿角羊 — sheep + deer — a woolly sheep body on slender deer legs, deer face and small antlers poking through the wool
- sheep_dove — 雲翼羊 — sheep + dove — a cloud-like woolly sheep with white dove wings, floating slightly as if gliding
- deer_dove — 翼鹿 — deer + dove — a graceful deer with large white dove wings spread and a feathered tail

Verify every PNG is RGBA with transparent corners (python3 PIL) and faces left. Report only: files written and anything you could not do.
