from fastapi import APIRouter
from pydantic import BaseModel
import urllib.request
import re
import os

router = APIRouter()

class PreviewRequest(BaseModel):
    url: str

@router.post("/preview")
async def preview_url(data: PreviewRequest):
    try:
        # Construir ruta absoluta en disco
        file_path = os.getcwd()+data.url
        
        # Leer el fichero
        with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
            html = f.read()

        # Extraer el <title>
        match = re.search(r"<title>(.*?)</title>", html, re.IGNORECASE | re.DOTALL)
        title = match.group(1).strip() if match else "Sin título"

        return {"title": title}

    except Exception as e:
        print(f"[ERROR] No se pudo leer el fichero: {e}")
        return {"error": "No se pudo obtener el fichero"}
