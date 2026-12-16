"""Vérifie les posts avant publication : champs, longueurs, photos, visuels à jour, interdits.

Usage : python marketing/outils/verifier.py      (code de sortie 1 s'il y a une erreur)
Aucune dépendance : Python 3.11+ seulement.
"""
from __future__ import annotations

import hashlib
import json
import re
import sys
from datetime import date
from pathlib import Path

RACINE = Path(__file__).resolve().parents[2]
POSTS = RACINE / "marketing" / "posts"
VISUELS = RACINE / "marketing" / "visuels"
PHOTOS = RACINE / "marketing" / "photos"
ILLUS = RACINE / "marketing" / "outils" / "illustrations"

MODELES = {"photo-titre", "photo-texte", "grand-chiffre", "texte-illustre", "liste", "reserver"}
PILIERS = {"patrimoine", "lac-nature", "gite", "pratique"}
STATUTS = {"planifie", "brouillon", "annule"}
FONDS = {None, "lac", "papier", "savoyard", "sapin", "sable"}
# Mots ou motifs qui ne doivent jamais sortir : code de la boîte à clés, prix.
INTERDITS = [r"\b7654\b", r"\d+\s?(€|eur\b|chf\b)", r"code (de la )?bo[iî]te"]


def empreinte(post: dict) -> str:
    contenu = json.dumps(post.get("slides", []), sort_keys=True, ensure_ascii=False)
    for nom in sorted({s.get("photo") for s in post.get("slides", []) if s.get("photo")}):
        chemin = PHOTOS / nom
        if chemin.exists():
            contenu += f"{nom}:{chemin.stat().st_size}"
    return hashlib.sha256(contenu.encode()).hexdigest()[:16]


def verifier() -> list[str]:
    erreurs: list[str] = []
    dates: dict[str, str] = {}
    for fichier in sorted(POSTS.glob("*.json")):
        nom = fichier.name
        try:
            post = json.loads(fichier.read_text(encoding="utf-8"))
        except json.JSONDecodeError as e:
            erreurs.append(f"{nom} : JSON invalide ({e})")
            continue
        e = lambda m: erreurs.append(f"{nom} : {m}")
        for champ in ("id", "date", "heure", "statut", "pilier", "legende", "hashtags", "slides"):
            if champ not in post:
                e(f"champ manquant « {champ} »")
        if erreurs and erreurs[-1].startswith(f"{nom} : champ manquant"):
            continue
        if fichier.stem != post["id"]:
            e("le nom du fichier doit être l'id du post")
        try:
            date.fromisoformat(post["date"])
        except ValueError:
            e(f"date invalide {post['date']}")
        if not post["id"].startswith(post["date"]):
            e("l'id doit commencer par la date")
        if not re.fullmatch(r"\d{2}:\d{2}", post["heure"]):
            e("heure au format HH:MM")
        if post["statut"] not in STATUTS:
            e(f"statut inconnu {post['statut']}")
        if post["pilier"] not in PILIERS:
            e(f"pilier inconnu {post['pilier']}")
        if post["statut"] == "planifie":
            if post["date"] in dates:
                e(f"deux posts le même jour ({dates[post['date']]})")
            dates[post["date"]] = nom
        tags = post["hashtags"]
        if not 3 <= len(tags) <= 30:
            e("entre 3 et 30 hashtags")
        for t in tags:
            if not re.fullmatch(r"[a-z0-9_àâäéèêëîïôöùûüç]+", t):
                e(f"hashtag invalide « {t} » (sans #, sans espace, en minuscules)")
        total = len(post["legende"].strip()) + 2 + sum(len(t) + 2 for t in tags)
        if total > 2200:
            e(f"légende trop longue ({total} > 2200 caractères)")
        texte_complet = post["legende"] + json.dumps(post["slides"], ensure_ascii=False)
        for motif in INTERDITS:
            if re.search(motif, texte_complet, re.IGNORECASE):
                e(f"contenu interdit (motif {motif})")
        slides = post["slides"]
        if not 1 <= len(slides) <= 10:
            e("entre 1 et 10 visuels")
        for i, s in enumerate(slides, 1):
            if s.get("modele") not in MODELES:
                e(f"visuel {i} : modèle inconnu {s.get('modele')}")
            if s.get("fond") not in FONDS:
                e(f"visuel {i} : fond inconnu {s.get('fond')}")
            if s.get("photo") and not (PHOTOS / s["photo"]).exists():
                e(f"visuel {i} : photo absente {s['photo']}")
            if s.get("modele") in ("photo-titre", "photo-texte") and not s.get("photo"):
                e(f"visuel {i} : ce modèle demande une photo")
            if s.get("illustration") and not (ILLUS / f"{s['illustration']}.svg").exists():
                e(f"visuel {i} : illustration absente {s['illustration']}")
        dossier = VISUELS / post["id"]
        jpgs = sorted(dossier.glob("*.jpg"))
        if len(jpgs) != len(slides):
            e(f"{len(jpgs)} visuels rendus pour {len(slides)} slides : lancez rendu.py")
        marque = dossier / ".empreinte"
        if jpgs and (not marque.exists() or marque.read_text().strip() != empreinte(post)):
            e("visuels pas à jour : lancez rendu.py")
    return erreurs


if __name__ == "__main__":
    erreurs = verifier()
    nb = len(list(POSTS.glob("*.json")))
    if erreurs:
        print(f"{len(erreurs)} problème(s) sur {nb} posts :")
        for err in erreurs:
            print(" -", err)
        sys.exit(1)
    print(f"{nb} posts vérifiés, tout est en ordre.")
