Make the MUTANT (突變) species of the "西奈山" scene: each one is a single new creature that clearly fuses the features of its two parent animals. Work only in `public/scenes/wilderness/`; do not touch code or any other file, and do not change any existing PNG. Use your image generation / editing tool, always starting FROM the parents' existing sprites in this folder (`<parent>-2.png`, also `<parent>-1.png` for the baby) so the style stays identical: the same soft low-poly 3D look, colours, lighting, line quality and 3/4 side camera angle.

For each mutant below write two new transparent PNGs:
- `<id>-1.png` — **Lv1 幼崽 (baby)**: the mutant as a cute baby: big head, round soft body, short legs, big eyes. NO accessory.
- `<id>-2.png` — **Lv2 成長 (grown)**: the mature mutant, wearing BOTH parents' Lv2 accessories if they fit naturally (camel: colourful saddle blanket, donkey: a small saddle bag, quail: a little head plume, ibex: a colourful woven collar with tassels and a golden bell).
Every mutant faces LEFT (head on the left side of the image). It must read as one believable animal, not two animals glued together, and both parents must be recognisable at a glance. No gold halo, no ground, no shadow, no text. Crop tightly; about the same pixel height as the parents' sprites.

Mutants (id — name — parents — fusion idea):
- camel_donkey — 駝驢 — camel + donkey — a donkey with long donkey ears and a camel hump and sandy camel fur
- camel_quail — 鶉駝 — camel + quail — a small camel with speckled quail feathers, a quail head plume and tiny quail wings
- camel_ibex — 角駝 — camel + ibex — a camel with big curved ibex horns and an ibex beard
- donkey_quail — 羽驢 — donkey + quail — a donkey with a quail head plume and small speckled quail wings
- donkey_ibex — 角驢 — donkey + ibex — a donkey with curved ibex horns and a little ibex beard
- quail_ibex — 角鶉 — quail + ibex — a plump quail with small curved ibex horns and an ibex beard

Verify every PNG is RGBA with transparent corners (python3 PIL) and faces left. Report only: files written and anything you could not do.
