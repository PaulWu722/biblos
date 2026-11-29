Make the MUTANT (突變) species of the "伯利恆的野地" scene: each one is a single new creature that clearly fuses the features of its two parent animals. Work only in `public/scenes/bethlehem/`; do not touch code or any other file, and do not change any existing PNG. Use your image generation / editing tool, always starting FROM the parents' existing sprites in this folder (`<parent>-2.png`, also `<parent>-1.png` for the baby) so the style stays identical: the same soft low-poly 3D look, colours, lighting, line quality and 3/4 side camera angle.

For each mutant below write two new transparent PNGs:
- `<id>-1.png` — **Lv1 幼崽 (baby)**: the mutant as a cute baby: big head, round soft body, short legs, big eyes. NO accessory.
- `<id>-2.png` — **Lv2 成長 (grown)**: the mature mutant, wearing BOTH parents' Lv2 accessories if they fit naturally (lamb: a ribbon around its neck, sheepdog: a bandana, ox: a bell on a collar, donkeyBlue: its blue/purple blanket).
Every mutant faces LEFT (head on the left side of the image). It must read as one believable animal, not two animals glued together, and both parents must be recognisable at a glance. No gold halo, no ground, no shadow, no text. Crop tightly; about the same pixel height as the parents' sprites.

Mutants (id — name — parents — fusion idea):
- lamb_sheepdog — 羊毛犬 — lamb + sheepdog — a sheepdog covered in fluffy lamb wool, with the dog face and ears
- lamb_ox — 綿牛 — lamb + ox — a small ox covered in fluffy lamb wool, with ox horns and ox face
- lamb_donkeyBlue — 綿驢 — lamb + donkeyBlue — a little donkey with long donkey ears and a fluffy lamb wool coat
- sheepdog_ox — 角犬 — sheepdog + ox — a sheepdog with small ox horns and ox-coloured patches
- sheepdog_donkeyBlue — 驢耳犬 — sheepdog + donkeyBlue — a sheepdog with long grey donkey ears and a donkey tail
- ox_donkeyBlue — 牛驢 — ox + donkeyBlue — a sturdy donkey with ox horns and an ox nose

Verify every PNG is RGBA with transparent corners (python3 PIL) and faces left. Report only: files written and anything you could not do.
