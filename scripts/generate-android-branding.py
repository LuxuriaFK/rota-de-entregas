from pathlib import Path
import io
import cairosvg
from PIL import Image

ROOT = Path("android/app/src/main/res")
SOURCE = Path("assets/drive-entregas-br-icon.svg")
SIZES = {
    "mipmap-mdpi": 48,
    "mipmap-hdpi": 72,
    "mipmap-xhdpi": 96,
    "mipmap-xxhdpi": 144,
    "mipmap-xxxhdpi": 192,
}
svg = SOURCE.read_bytes()
for folder, size in SIZES.items():
    target = ROOT / folder
    target.mkdir(parents=True, exist_ok=True)
    png = cairosvg.svg2png(bytestring=svg, output_width=size, output_height=size)
    image = Image.open(io.BytesIO(png)).convert("RGBA")
    image.save(target / "ic_launcher.png", optimize=True)
    image.save(target / "ic_launcher_round.png", optimize=True)

values = ROOT / "values" / "strings.xml"
values.parent.mkdir(parents=True, exist_ok=True)
content = values.read_text(encoding="utf-8") if values.exists() else '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n</resources>\n'
import re
if re.search(r'<string name="app_name">.*?</string>', content):
    content = re.sub(r'<string name="app_name">.*?</string>', '<string name="app_name">DRIVE ENTREGAS BR</string>', content)
else:
    content = content.replace('</resources>', '    <string name="app_name">DRIVE ENTREGAS BR</string>\n</resources>')
values.write_text(content, encoding="utf-8")
print("DRIVE ENTREGAS BR SVG launcher icon generated for all Android densities.")
