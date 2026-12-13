# /// script
# requires-python = ">=3.10"
# dependencies = ["python-xlib", "pillow"]
# ///
"""Click in a program's window from a script, for the two clicks DaVinci Resolve's free edition needs by hand at every start
(open the project, start the scripting bridge: docs/FOOTAGE.md, section 1). Works on X and on XWayland windows.

    uv run engine/xwin.py list                      every window: id, class, title, position and size
    uv run engine/xwin.py shot <window id> out.png  a picture of one window: read it to find where to click
    uv run engine/xwin.py click <x> <y> [times]     click at screen coordinates (window position + the point in the picture); 2 = double click
    uv run engine/xwin.py move <x> <y>              only move the pointer (a menu opens on hover)
    uv run engine/xwin.py key <keysym> ...          press keys, e.g. Return
"""
import sys, time
from Xlib import X, display, XK
from Xlib.ext import xtest
from PIL import Image
d = display.Display()
root = d.screen().root
def walk(w, depth=0, out=None):
    out = [] if out is None else out
    try:
        name = w.get_wm_name(); cls = w.get_wm_class(); g = w.get_geometry(); a = w.get_attributes()
        if (name or cls) and a.map_state == X.IsViewable:
            t = w.translate_coords(root, 0, 0)
            out.append((w.id, cls, name, -t.x, -t.y, g.width, g.height))
        for c in w.query_tree().children: walk(c, depth + 1, out)
    except Exception: pass
    return out
cmd = sys.argv[1]
if cmd == "list":
    for r in walk(root): print(hex(r[0]), r[1], repr(r[2]), r[3:])
elif cmd == "shot":
    w = d.create_resource_object("window", int(sys.argv[2], 16)); g = w.get_geometry()
    raw = w.get_image(0, 0, g.width, g.height, X.ZPixmap, 0xffffffff)
    Image.frombytes("RGB", (g.width, g.height), raw.data, "raw", "BGRX").save(sys.argv[3]); print(g.width, g.height)
elif cmd in ("click", "move"):
    x, y = int(sys.argv[2]), int(sys.argv[3]); n = int(sys.argv[4]) if len(sys.argv) > 4 and cmd == "click" else 1
    xtest.fake_input(d, X.MotionNotify, x=x, y=y); d.sync(); time.sleep(0.15)
    if cmd == "click":
        for i in range(n):
            xtest.fake_input(d, X.ButtonPress, 1); d.sync(); time.sleep(0.05)
            xtest.fake_input(d, X.ButtonRelease, 1); d.sync(); time.sleep(0.08)
elif cmd == "key":
    for k in sys.argv[2:]:
        code = d.keysym_to_keycode(XK.string_to_keysym(k))
        xtest.fake_input(d, X.KeyPress, code); d.sync(); time.sleep(0.05)
        xtest.fake_input(d, X.KeyRelease, code); d.sync(); time.sleep(0.1)
