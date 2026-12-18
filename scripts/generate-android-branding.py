from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path("android/app/src/main/res")
SIZES = {
    "mipmap-mdpi": 48,
    "mipmap-hdpi": 72,
    "mipmap-xhdpi": 96,
    "mipmap-xxhdpi": 144,
    "mipmap-xxxhdpi": 192,
}

def make_icon(size: int) -> Image.Image:
    scale = size / 512
    im = Image.new("RGBA", (size, size), (0, 151, 57, 255))
    d = ImageDraw.Draw(im)
    def p(v): return int(v * scale)
    # Premium green field, gold ring and subtle blue base.
    d.rounded_rectangle((p(12),p(12),p(500),p(500)), radius=p(112), fill=(0,151,57,255))
    d.ellipse((p(54),p(54),p(458),p(458)), fill=(0,116,52,255), outline=(255,204,0,255), width=p(12))
    d.ellipse((p(82),p(82),p(430),p(430)), fill=(0,151,57,255), outline=(255,255,255,55), width=p(3))
    # Motorcycle silhouette: two wheels, chassis, tank, seat and handlebar.
    white=(255,255,255,255); dark=(7,28,46,255); yellow=(255,204,0,255); blue=(0,39,118,255)
    d.ellipse((p(112),p(278),p(222),p(388)), outline=white, width=p(15))
    d.ellipse((p(300),p(278),p(410),p(388)), outline=white, width=p(15))
    d.ellipse((p(147),p(313),p(187),p(353)), fill=yellow)
    d.ellipse((p(335),p(313),p(375),p(353)), fill=yellow)
    d.line([(p(166),p(333)),(p(225),p(250)),(p(300),p(333)),(p(166),p(333))], fill=white, width=p(13), joint="curve")
    d.line([(p(225),p(250)),(p(270),p(235)),(p(325),p(250))], fill=white, width=p(13), joint="curve")
    d.polygon([(p(212),p(248)),(p(260),p(210)),(p(319),p(230)),(p(300),p(270)),(p(235),p(278))], fill=yellow)
    d.polygon([(p(190),p(226)),(p(246),p(210)),(p(282),p(221)),(p(255),p(236)),(p(205),p(240))], fill=white)
    d.line([(p(315),p(247)),(p(344),p(211)),(p(377),p(211))], fill=white, width=p(11))
    d.line([(p(342),p(210)),(p(352),p(193))], fill=white, width=p(9))
    d.line([(p(205),p(252)),(p(185),p(215)),(p(158),p(215))], fill=white, width=p(10))
    # BR badge in Brazil colors.
    d.rounded_rectangle((p(205),p(395),p(307),p(445)), radius=p(16), fill=blue, outline=yellow, width=p(4))
    try:
        font=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",p(30))
    except OSError:
        font=ImageFont.load_default()
    box=d.textbbox((0,0),"BR",font=font)
    d.text((p(256)-(box[2]-box[0])/2,p(420)-(box[3]-box[1])/2-p(3)),"BR",font=font,fill=yellow)
    return im

for folder, size in SIZES.items():
    target=ROOT/folder
    target.mkdir(parents=True,exist_ok=True)
    icon=make_icon(size)
    icon.save(target/"ic_launcher.png", optimize=True)
    icon.save(target/"ic_launcher_round.png", optimize=True)

values=ROOT/"values"/"strings.xml"
values.parent.mkdir(parents=True,exist_ok=True)
content=values.read_text(encoding="utf-8") if values.exists() else '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n</resources>\n'
import re
if re.search(r'<string name="app_name">.*?</string>',content):
    content=re.sub(r'<string name="app_name">.*?</string>','<string name="app_name">DRIVE ENTREGAS BR</string>',content)
else:
    content=content.replace('</resources>','    <string name="app_name">DRIVE ENTREGAS BR</string>\n</resources>')
values.write_text(content,encoding="utf-8")
print("Android launcher icons and app label generated.")
