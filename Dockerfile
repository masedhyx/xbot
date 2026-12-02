# Image resmi Playwright sudah berisi Chromium dan dependensinya.
# Versi image harus sama dengan versi playwright di requirements.txt (1.47.0).
FROM mcr.microsoft.com/playwright/python:v1.47.0-jammy
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY browse_server.py .
# Render memberi port lewat $PORT. Bila tidak ada, pakai 8765.
CMD sh -c "uvicorn browse_server:app --host 0.0.0.0 --port ${PORT:-8765}"
