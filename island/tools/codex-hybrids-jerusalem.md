Make the MUTANT (突變) species of the "新耶路撒冷" scene: each one is a single new creature that clearly fuses the features of its two parent animals. Work only in `public/scenes/jerusalem/`; do not touch code or any other file, and do not change any existing PNG. Use your image generation / editing tool, always starting FROM the parents' existing sprites in this folder (`<parent>-2.png`, also `<parent>-1.png` for the baby) so the style stays identical: the same soft low-poly 3D look, colours, lighting, line quality and 3/4 side camera angle.

For each mutant below write two new transparent PNGs:
- `<id>-1.png` — **Lv1 幼崽 (baby)**: the mutant as a cute baby: big head, round soft body, short legs, big eyes. NO accessory.
- `<id>-2.png` — **Lv2 成長 (grown)**: the mature mutant, wearing BOTH parents' Lv2 accessories if they fit naturally (lion: a tiny golden crown, lambGlow: a soft white glow around its wool, leopard: a soft collar, eagle: wide golden-tipped wings).
Every mutant faces LEFT (head on the left side of the image). It must read as one believable animal, not two animals glued together, and both parents must be recognisable at a glance. No gold halo, no ground, no shadow, no text. Crop tightly; about the same pixel height as the parents' sprites.

Mutants (id — name — parents — fusion idea):
- lion_lambGlow — 獅羊 — lion + lambGlow — a gentle lion whose mane is soft glowing white lamb wool
- lion_leopard — 斑獅 — lion + leopard — a lion with a mane and leopard spots all over its coat
- lion_eagle — 鷹獅 — lion + eagle — a lion body with eagle wings and eagle feathers on its chest and mane
- lambGlow_leopard — 豹羊 — lambGlow + leopard — a lamb with leopard spots on its wool and a leopard tail
- lambGlow_eagle — 翼羊 — lambGlow + eagle — a glowing white lamb with eagle wings
- leopard_eagle — 翼豹 — leopard + eagle — a leopard with eagle wings

Verify every PNG is RGBA with transparent corners (python3 PIL) and faces left. Report only: files written and anything you could not do.
