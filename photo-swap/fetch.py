# Reads photo-swap/wanted.txt: lines "outpath pexels_id width height" (height 0 = keep ratio)
import os, urllib.request, io, sys
from PIL import Image
ok = bad = 0
for line in open("photo-swap/wanted.txt"):
    p = line.split()
    if len(p) < 4 or line.startswith("#"):
        continue
    out, pid, w, h = p[0], p[1], int(p[2]), int(p[3])
    if os.path.exists(out):
        continue
    q = f"auto=compress&cs=tinysrgb&w={w}" + (f"&h={h}&fit=crop" if h else "")
    url = f"https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg?{q}"
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        data = urllib.request.urlopen(req, timeout=60).read()
        im = Image.open(io.BytesIO(data)).convert("RGB")
        if h and im.size != (w, h):
            r = max(w / im.width, h / im.height)
            im = im.resize((round(im.width * r), round(im.height * r)), Image.LANCZOS)
            l, t = (im.width - w) // 2, (im.height - h) // 2
            im = im.crop((l, t, l + w, t + h))
        os.makedirs(os.path.dirname(out), exist_ok=True)
        q = 82
        while True:
            im.save(out, "JPEG", quality=q, optimize=True, progressive=True)
            if os.path.getsize(out) < 300_000 or q <= 60:
                break
            q -= 6
        ok += 1
    except Exception as e:
        print("FAIL", out, pid, e); bad += 1
print("ok", ok, "fail", bad)
