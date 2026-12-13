# Brief for new backdrop rooms

Give this to an agent that has an image generation tool (see `docs/FOOTAGE.md`, section 3). Replace the parts in `<...>`.
The description of the speaker's light below is the one that worked for the December 2026 shoot (`ref-speaker.jpg`); rewrite it for other footage.

---

Generate photorealistic background plates with your image generation tool, to be composited behind a cut-out talking-head speaker in vertical video ads.
Use real image generation; do NOT draw them with code. If you have no image generation tool, stop and say so.

First open and study the reference frame of the speaker: `<repo>/backdrops/ref-speaker.jpg` (the real footage, graded; the wall behind him will be removed).
Note his light: soft, bright, warm-cream key from the front and slightly camera-left, gentle falloff to camera-right, white shirt close to cream-white,
no hard shadows. He is filmed selfie-style, close to the lens, the phone slightly below face height. Each plate must look like the room that light could
come from: the same colour temperature (warm cream, about 4000 to 4500 K look, not orange), a similar overall brightness (a bright to mid-key interior,
a touch darker than his face so he stands out), and brighter on the left side of the frame than on the right (as if a large window or soft lamp is out of
frame on the left).

Make <4> plates, each one 16:9 landscape, as large as your tool allows, final files exactly 2560x1440 (upscale with Lanczos if needed):

1. `<name>.jpg`: <the room, seen at an angle so it recedes: what runs along the left and right, what stands on the far wall 5 to 6 metres back, where the light comes from, the palette>
2. ...

Rooms that worked: a bright home library with shelves running away from the camera and a reading chair and floor lamp on the far wall; the same library in
early evening with practical lamps glowing at several distances; a living room / majlis with a sofa in the mid-ground and a sheer-curtained window on the left;
a creator's home office with a desk and plant in the mid-ground and a doorway further back.

Rules for every plate:
- EMPTY room: no people, no readable text, no logos, no screens showing content, no watermark.
- Real DEPTH: a room that recedes away from the camera with things at several distances, never a wall of shelves parallel to the camera.
- It is the out-of-focus background of a close portrait: everything defocused as if shot at f/1.8 focused 50 cm from the lens. Blur increases with distance:
  mid-ground objects soft, the far wall softer with round bokeh on lights. Nothing sharp anywhere.
- Camera at chest height, looking very slightly upward, into the room (perspective lines converging toward a point near the centre of the frame, a little
  above the middle). Verticals upright, horizon level.
- The region behind where his head will be (the middle third of the width, upper two thirds of the height) must show depth too (far shelves, the far wall,
  a doorway), never a plain flat panel. Keep that region free of very bright lights and of strong contrast, and somewhat calmer than the sides, so a face in
  front of it stays readable.
- The frame will be cropped to a vertical slice about 45% of the width around the centre, and also shown as a wide card: the composition must work in both.
- Natural photo look with subtle grain, not a 3D render or illustration.

Save as high-quality JPEG (quality about 92) into `<repo>/backdrops/`. Do not modify or delete anything else in that repository.
Verify each file opens and is 2560x1440. Finish with a short list: path, pixel size, one line on what is in it, where its light comes from, and anything off-brief.
