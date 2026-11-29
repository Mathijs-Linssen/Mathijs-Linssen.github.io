# AutoMathys Studio & M@WARE SaaS - Statusoverzicht (29-11-2026)

## 1. Actieve Websites & Links
- **NL Hoofdpagina (GitHub Pages):** https://github.io
- **NL Kanaal 8 Spelshow:** https://github.io/planeet_show.html
- **Spaanse Editie & Gids:** https://github.io/es/ (en /planeet_show_es.html)
- **Lokaal op USB-stick (R:\):** http://localhost:8080/tv_gids.html & http://localhost:8080/live.html
- **DuckDNS (elk uur bijgewerkt):** http://duckdns.org & http://duckdns.org

## 2. Wat al werkt
- **M@WARE SaaS-API (saas_core_api.py):** Draait op poort 8080 met sleutelbeveiliging (X-AutoMathys-Key) en CORS op mathijs-linssen.github.io.
- **Godot 4.7.2 3D-Wereld (E:\m@ware\Godot_MMO):** 2K resolutie, ronde 3D-commandotafel met 12 zetels, zwevende wereldbol (F = 3s freeze), level-wissel (Tab) en 3D-universum met Vector3 coördinaten + back-up ZIP (E:\m@ware\Godot_MMO_2K_Pack.zip).
- **Spielberg & MasterRegie (E:\m@ware\Spielberg\spielberg_24_7_assistent.py):** Bestaande 24/7 scripts staan intact.

## 3. Waar we zijn gestrand (voor later)
- **GitHub Pages upload afronden:** Zorg dat E:\m@ware\VideoMaker\newsroom7\netlify_upload gepusht is naar Mathijs-Linssen.github.io.
- **Ziggo-modem -> Linksys dubbele NAT:** Poort 80, 443 en 9090 in het Ziggo-modem (192.168.178.1) nog doorzetten naar de Linksys-router als je DuckDNS zonder Cloudflare-tunnel direct wilt gebruiken.
- **Godot 3D WebSocket (ws://) koppelen aan publieke SaaS-sleutel:** Zodat externe spelers via hun sleutel ook live stoelen/namen aan de 3D-tafel kunnen innemen.
