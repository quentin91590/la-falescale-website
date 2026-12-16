"""Fabrique les visuels (JPEG 1080 x 1350) des posts de marketing/posts/*.json.

Usage, depuis la racine du dépôt :
    python marketing/outils/rendu.py              # rend les posts nouveaux ou modifiés
    python marketing/outils/rendu.py --tout       # refait tous les visuels
    python marketing/outils/rendu.py 2027-01-05-bienvenue   # un seul post

Les images sont écrites dans marketing/visuels/<id>/01.jpg, 02.jpg...
Il faut Python 3, Jinja2, Pillow et Playwright (navigateur Chromium ou Chrome).
"""
from __future__ import annotations

import hashlib
import io
import json
import sys
from pathlib import Path

from jinja2 import Environment, FileSystemLoader
from PIL import Image

RACINE = Path(__file__).resolve().parents[2]
DOSSIER_POSTS = RACINE / "marketing" / "posts"
DOSSIER_VISUELS = RACINE / "marketing" / "visuels"
DOSSIER_PHOTOS = RACINE / "marketing" / "photos"
DOSSIER_ILLUS = RACINE / "marketing" / "outils" / "illustrations"
MODELES = RACINE / "marketing" / "outils" / "modeles"

FONDS_PAR_PILIER = {"patrimoine": "lac", "lac-nature": "sapin", "gite": "papier", "pratique": "sable"}


def empreinte(post: dict) -> str:
    """Empreinte du contenu visuel, pour ne refaire que ce qui a changé."""
    contenu = json.dumps(post.get("slides", []), sort_keys=True, ensure_ascii=False)
    photos = sorted({s.get("photo") for s in post.get("slides", []) if s.get("photo")})
    for nom in photos:
        chemin = DOSSIER_PHOTOS / nom
        if chemin.exists():
            contenu += f"{nom}:{chemin.stat().st_size}"
    return hashlib.sha256(contenu.encode()).hexdigest()[:16]


def lire_posts(ids: list[str] | None = None) -> list[dict]:
    posts = []
    for fichier in sorted(DOSSIER_POSTS.glob("*.json")):
        post = json.loads(fichier.read_text(encoding="utf-8"))
        if ids and post["id"] not in ids:
            continue
        posts.append(post)
    return posts


def lancer_navigateur(p):
    for options in ({"channel": "chrome"}, {}):
        try:
            return p.chromium.launch(**options)
        except Exception:  # navigateur absent : on essaie le suivant
            continue
    raise SystemExit("Aucun navigateur trouvé : lancez « python -m playwright install chromium ».")


def rendre(posts: list[dict], forcer: bool = False) -> list[str]:
    from playwright.sync_api import sync_playwright

    env = Environment(loader=FileSystemLoader(MODELES), autoescape=False)
    modele = env.get_template("visuel.html")
    faits = []
    with sync_playwright() as p:
        navigateur = lancer_navigateur(p)
        page = navigateur.new_page(viewport={"width": 1080, "height": 1350}, device_scale_factor=1)
        for post in posts:
            dossier = DOSSIER_VISUELS / post["id"]
            marque = dossier / ".empreinte"
            e = empreinte(post)
            if not forcer and marque.exists() and marque.read_text().strip() == e:
                continue
            dossier.mkdir(parents=True, exist_ok=True)
            for ancien in dossier.glob("*.jpg"):
                ancien.unlink()
            slides = post["slides"]
            for i, slide in enumerate(slides, start=1):
                illu = ""
                if slide.get("illustration"):
                    illu = (DOSSIER_ILLUS / f"{slide['illustration']}.svg").read_text(encoding="utf-8")
                photo = ""
                if slide.get("photo"):
                    chemin = DOSSIER_PHOTOS / slide["photo"]
                    if not chemin.exists():
                        raise SystemExit(f"{post['id']} : photo introuvable {slide['photo']}")
                    photo = chemin.as_uri()
                html = modele.render(
                    slide=slide, numero=i, total=len(slides), illustration=illu, photo=photo,
                    racine=RACINE.as_uri(), defaut_fond=FONDS_PAR_PILIER.get(post.get("pilier"), "lac"),
                )
                fichier_html = dossier / f".{i:02d}.html"
                fichier_html.write_text(html, encoding="utf-8")
                page.goto(fichier_html.as_uri())
                page.wait_for_load_state("networkidle")
                page.evaluate("document.fonts.ready")
                png = page.screenshot(type="png", full_page=False)
                fichier_html.unlink()
                Image.open(io.BytesIO(png)).convert("RGB").save(dossier / f"{i:02d}.jpg", "JPEG", quality=90, optimize=False)
            marque.write_text(e)
            faits.append(post["id"])
        navigateur.close()
    return faits


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    faits = rendre(lire_posts(args or None), forcer="--tout" in sys.argv)
    print(f"Visuels faits : {len(faits)}")
    for f in faits:
        print(" -", f)
