# Ejecuta: pip install qrcode[pil] reportlab
# Luego: python generar_qr.py https://TU-PROYECTO.vercel.app
import json, sys
from pathlib import Path
import qrcode
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.pdfgen import canvas

if len(sys.argv) < 2:
    raise SystemExit("Uso: python generar_qr.py https://tu-proyecto.vercel.app")
base = sys.argv[1].rstrip("/")
data = json.loads(Path("private/private-data.json").read_text(encoding="utf-8"))
out = Path("qr")
out.mkdir(exist_ok=True)
pdf = canvas.Canvas("48_QR_Christmas_Level_24.pdf", pagesize=A4)
page_w, page_h = A4

# 6 días por página, con un QR de Rita y uno de Andrew por cada día.
for start_day in range(1, 25, 6):
    for day in range(start_day, min(start_day + 6, 25)):
        row = day - start_day
        y_top = page_h - (18 + row * 44) * mm
        for player, x_mm in (("rita", 24), ("andrew", 116)):
            gift = next(g for g in data["gifts"].values()
                        if g["player"] == player and g["day"] == day)
            token = next(t for t, g in data["gifts"].items()
                         if g["player"] == player and g["day"] == day)
            url = f"{base}/?gift={token}"
            filename = out / f"{player}_{day:02d}.png"
            qrcode.make(url).save(filename)
            x = x_mm * mm
            pdf.drawImage(str(filename), x, y_top - 29*mm, width=27*mm, height=27*mm)
            pdf.setFont("Helvetica-Bold", 9)
            pdf.drawString(x, y_top - 34*mm, f"{player.upper()} · NIVEL {day:02d}")
    if start_day + 6 <= 24:
        pdf.showPage()
pdf.save()
print("Listo: 48_QR_Christmas_Level_24.pdf y carpeta qr/")
