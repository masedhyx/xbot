"""
Backend browser untuk EdhyX. Endpoint: POST /browse
Body: {"url": "...", "aksi": "buka|ambil|klik|isi", "selector": "", "nilai": ""}
Balasan: {"text": "...", "title": "...", "url": "..."}

Jalankan:
  pip install fastapi uvicorn playwright
  playwright install chromium
  uvicorn browse_server:app --host 127.0.0.1 --port 8765
"""
import hmac
import ipaddress
import os
import socket
from urllib.parse import urlparse

from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from playwright.async_api import async_playwright
from pydantic import BaseModel

# Asal (origin) halaman EdhyX yang boleh memanggil backend ini.
# Isi dengan "*" untuk uji coba, atau alamat halaman Anda untuk lebih aman.
ALLOWED_ORIGINS = os.environ.get("BROWSE_ORIGINS", "*").split(",")
# Token rahasia. Kosong = tanpa token (tidak disarankan jika alamatnya publik).
BROWSE_TOKEN = os.environ.get("BROWSE_TOKEN", "")
TIMEOUT_MS = 20000
MAX_TEXT = 8000

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["POST"],
    allow_headers=["Content-Type", "X-Token"],
)


class Permintaan(BaseModel):
    url: str
    aksi: str = "buka"
    selector: str = ""
    nilai: str = ""


def cek_alamat(url: str) -> None:
    """Hanya https, dan tolak alamat yang mengarah ke jaringan lokal atau privat."""
    p = urlparse(url)
    if p.scheme != "https" or not p.hostname:
        raise HTTPException(400, "Hanya alamat https yang diizinkan")
    try:
        for info in socket.getaddrinfo(p.hostname, 443):
            ip = ipaddress.ip_address(info[4][0])
            if ip.is_private or ip.is_loopback or ip.is_link_local or ip.is_reserved:
                raise HTTPException(400, "Alamat jaringan lokal tidak diizinkan")
    except socket.gaierror:
        raise HTTPException(400, "Alamat tidak bisa diselesaikan")


@app.post("/browse")
async def browse(req: Permintaan, x_token: str | None = Header(default=None)):
    if BROWSE_TOKEN and not hmac.compare_digest(x_token or "", BROWSE_TOKEN):
        raise HTTPException(401, "Token tidak valid")
    cek_alamat(req.url)
    if req.aksi not in ("buka", "ambil", "klik", "isi"):
        req.aksi = "buka"

    async with async_playwright() as pw:
        browser = await pw.chromium.launch(headless=True)
        try:
            page = await browser.new_page()
            page.set_default_timeout(TIMEOUT_MS)
            await page.goto(req.url, wait_until="domcontentloaded")

            if req.aksi == "klik":
                if not req.selector:
                    raise HTTPException(400, "selector wajib untuk klik")
                await page.click(req.selector)
                await page.wait_for_load_state("domcontentloaded")
            elif req.aksi == "isi":
                if not req.selector:
                    raise HTTPException(400, "selector wajib untuk isi")
                await page.fill(req.selector, req.nilai)

            # Pemeriksaan ulang setelah redirect atau klik.
            cek_alamat(page.url)

            teks = await page.inner_text("body")
            return {
                "text": teks[:MAX_TEXT],
                "title": await page.title(),
                "url": page.url,
            }
        finally:
            await browser.close()
