from fastapi import APIRouter
from pydantic import BaseModel
import urllib.request
import re

router = APIRouter()

class PreviewRequest(BaseModel):
    url: str

@router.post("/preview")
async def preview_url(data: PreviewRequest):
    try:
        print(f"[SSRF DEBUG] Haciendo GET a: {data.url}")

        # Petición HTTP GET desde el backend
        with urllib.request.urlopen(data.url, timeout=5) as response:
            html = response.read().decode("utf-8", errors="ignore")

        # Extraer el <title>
        match = re.search(r"<title>(.*?)</title>", html, re.IGNORECASE | re.DOTALL)
        title = match.group(1).strip() if match else "Sin título"

        return {"title": title}

    except Exception as e:
        print(f"[SSRF ERROR] Falló GET a {data.url}: {e}")
        return {"error": "No se pudo obtener la URL"}
