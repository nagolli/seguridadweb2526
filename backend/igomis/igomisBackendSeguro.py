from fastapi import APIRouter
from pydantic import BaseModel
from urllib.parse import urljoin, urlparse
import urllib.request
import re

router = APIRouter()

class PreviewRequest(BaseModel):
    url: str

@router.post("/preview")
async def preview_url(data: PreviewRequest):
    try:
        # Cambiamos la filosofía: solo permitimos rutas internas, nosotros decidiremos que se llama unicamente a la web
        if not data.url.startswith("/"):
            raise ValueError("Ruta inválida")

        BASE_URL = "http://localhost:1234"
        #Con urljoin evitamos ataques SSRF al normalizar la URL
        target_url = urljoin(BASE_URL, data.url)
        print(f"[SSRF DEBUG] Haciendo GET a: {target_url}")

        #Por si acaso se nos escapa algo de alguna otra manera, volvemos a comprobar que la URL resultante es interna
        parsed = urlparse(target_url)
        if parsed.netloc != "localhost:1234":
            raise ValueError("Destino no permitido")

        # Petición HTTP GET desde el backend
        with urllib.request.urlopen(target_url, timeout=5) as response:
            html = response.read().decode("utf-8", errors="ignore")

        # Extraer el <title>
        match = re.search(r"<title>(.*?)</title>", html, re.IGNORECASE | re.DOTALL)
        title = match.group(1).strip() if match else "Sin título"

        return {"title": title}

    except Exception as e:
        print(f"[SSRF ERROR] Falló GET a {data.url}: {e}")
        return {"error": "No se pudo obtener la URL"}
