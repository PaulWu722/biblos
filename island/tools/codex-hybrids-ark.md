Make the MUTANT (突變) species of the "亞拉臘山" scene: each one is a single new creature that clearly fuses the features of its two parent animals. Work only in `public/scenes/ark/`; do not touch code or any other file, and do not change any existing PNG. Use your image generation / editing tool, always starting FROM the parents' existing sprites in this folder (`<parent>-2.png`, also `<parent>-1.png` for the baby) so the style stays identical: the same soft low-poly 3D look, colours, lighting, line quality and 3/4 side camera angle.

For each mutant below write two new transparent PNGs:
- `<id>-1.png` — **Lv1 幼崽 (baby)**: the mutant as a cute baby: big head, round soft body, short legs, big eyes. NO accessory.
- `<id>-2.png` — **Lv2 成長 (grown)**: the mature mutant, wearing BOTH parents' Lv2 accessories if they fit naturally (elephant: blanket on its back, giraffe: scarf, zebra: a fluffy tuft mane, raven: a tiny twig in its beak).
Every mutant faces LEFT (head on the left side of the image). It must read as one believable animal, not two animals glued together, and both parents must be recognisable at a glance. No gold halo, no ground, no shadow, no text. Crop tightly; about the same pixel height as the parents' sprites.

Mutants (id — name — parents — fusion idea):
- elephant_giraffe — 長頸象 — elephant + giraffe — an elephant with a long giraffe neck, giraffe ossicones and giraffe patches on its grey skin
- elephant_zebra — 斑紋象 — elephant + zebra — an elephant with black-and-white zebra stripes and a short zebra mane
- elephant_raven — 鴉翼象 — elephant + raven — a small elephant with glossy black raven wings and a black feathered tail
- giraffe_zebra — 斑紋長頸鹿 — giraffe + zebra — a giraffe whose coat is black-and-white zebra stripes, with a zebra mane along its neck
- giraffe_raven — 鴉翼長頸鹿 — giraffe + raven — a giraffe with glossy black raven wings on its shoulders
- zebra_raven — 黑翼斑馬 — zebra + raven — a zebra with glossy black raven wings and a black feathered tail

Verify every PNG is RGBA with transparent corners (python3 PIL) and faces left. Report only: files written and anything you could not do.
