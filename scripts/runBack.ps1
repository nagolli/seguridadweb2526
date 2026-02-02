# scripts/runBack.ps1

# Ir a la raíz del proyecto
Set-Location "$PSScriptRoot/.."

# Activar entorno virtual si existe
if (Test-Path "./venv/Scripts/Activate.ps1") {
    & ./venv/Scripts/Activate.ps1
}

# Lanzar FastAPI
uvicorn backend.main:app --reload
