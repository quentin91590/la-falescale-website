"""Publie le post du jour sur Instagram (et sur la fiche Google si elle est branchée).

Lancé chaque jour par GitHub Actions (.github/workflows/publication-marketing.yml).
Il ne publie qu'un post par passage et par canal : le plus ancien post « planifie » dont
l'heure est passée, daté de moins de 10 jours, et pas encore publié sur ce canal.
Rien n'est écrit dans le dépôt : pour savoir si un post est déjà en ligne, le script
compare le début des légendes avec les derniers posts du compte.

Variables d'environnement (secrets GitHub) :
  IG_ACCESS_TOKEN      jeton Instagram longue durée (API Instagram avec connexion Instagram)
  IG_USER_ID           facultatif : identifiant du compte Instagram (sinon lu avec /me)
  GBP_CLIENT_ID, GBP_CLIENT_SECRET, GBP_REFRESH_TOKEN, GBP_ACCOUNT_ID, GBP_LOCATION_ID
                       facultatifs : fiche Google (après accord de Google pour l'API)
  LIEN_RESERVATION     lien du bouton « Réserver » de la fiche Google
  SIMULATION=1         affiche ce qui serait publié, sans rien publier

Aucune dépendance : Python 3.11+ seulement.
"""
from __future__ import annotations

import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

RACINE = Path(__file__).resolve().parents[2]
DOSSIER_POSTS = RACINE / "marketing" / "posts"
DOSSIER_VISUELS = RACINE / "marketing" / "visuels"
PARIS = ZoneInfo("Europe/Paris")
FENETRE_JOURS = 10
VERSION_GRAPH = os.environ.get("IG_GRAPH_VERSION", "v26.0")
SIMULATION = os.environ.get("SIMULATION", "") in ("1", "true", "oui")


# ---------- outils ----------

def journal(message: str) -> None:
    print(message, flush=True)


def requete(url: str, methode: str = "GET", donnees: dict | None = None, entetes: dict | None = None,
            json_corps: dict | None = None) -> dict:
    corps = None
    entetes = dict(entetes or {})
    if json_corps is not None:
        corps = json.dumps(json_corps).encode()
        entetes["Content-Type"] = "application/json"
    elif donnees is not None:
        corps = urllib.parse.urlencode(donnees).encode()
    req = urllib.request.Request(url, data=corps, method=methode, headers=entetes)
    try:
        with urllib.request.urlopen(req, timeout=60) as rep:
            texte = rep.read().decode() or "{}"
            return json.loads(texte)
    except urllib.error.HTTPError as erreur:
        detail = erreur.read().decode(errors="replace")
        raise RuntimeError(f"{methode} {url.split('?')[0]} : HTTP {erreur.code} {detail}") from None


def cle(texte: str) -> str:
    """Début de légende normalisé, pour reconnaître un post déjà publié."""
    return re.sub(r"\W+", "", (texte or "").lower())[:60]


def url_visuels(post: dict) -> list[str]:
    depot = os.environ.get("GITHUB_REPOSITORY", "quentin91590/la-falescale-website")
    branche = os.environ.get("BRANCHE_VISUELS", "main")
    base = os.environ.get("BASE_URL_VISUELS", f"https://raw.githubusercontent.com/{depot}/{branche}/marketing/visuels")
    fichiers = sorted((DOSSIER_VISUELS / post["id"]).glob("*.jpg"))
    if len(fichiers) != len(post["slides"]):
        raise RuntimeError(f"{post['id']} : {len(fichiers)} visuels pour {len(post['slides'])} slides. Lancez rendu.py.")
    return [f"{base}/{post['id']}/{f.name}" for f in fichiers]


def verifier_url(url: str) -> None:
    req = urllib.request.Request(url, method="HEAD")
    with urllib.request.urlopen(req, timeout=30) as rep:
        if rep.status != 200 or "image" not in rep.headers.get("Content-Type", ""):
            raise RuntimeError(f"Visuel inaccessible : {url}")


def legende_complete(post: dict) -> str:
    tags = " ".join(f"#{h}" for h in post.get("hashtags", []))
    return f"{post['legende'].strip()}\n\n{tags}".strip()


def posts_a_publier(maintenant: datetime) -> list[dict]:
    posts = []
    for fichier in sorted(DOSSIER_POSTS.glob("*.json")):
        post = json.loads(fichier.read_text(encoding="utf-8"))
        if post.get("statut") != "planifie":
            continue
        quand = datetime.fromisoformat(f"{post['date']}T{post.get('heure', '18:00')}").replace(tzinfo=PARIS)
        if quand <= maintenant and quand >= maintenant - timedelta(days=FENETRE_JOURS):
            post["_quand"] = quand
            posts.append(post)
    return sorted(posts, key=lambda p: p["_quand"])


# ---------- Instagram ----------

class Instagram:
    def __init__(self, jeton: str, identifiant: str | None):
        self.jeton = jeton
        self.base = os.environ.get("IG_BASE_URL", f"https://graph.instagram.com/{VERSION_GRAPH}")
        self.id = identifiant or requete(f"{self.base}/me?fields=user_id,username&access_token={jeton}")["user_id"]

    def deja_publies(self) -> set[str]:
        rep = requete(f"{self.base}/{self.id}/media?fields=caption,timestamp&limit=30&access_token={self.jeton}")
        return {cle(m.get("caption", "")) for m in rep.get("data", [])}

    def attendre(self, conteneur: str) -> None:
        for _ in range(30):
            etat = requete(f"{self.base}/{conteneur}?fields=status_code&access_token={self.jeton}").get("status_code")
            if etat == "FINISHED":
                return
            if etat in ("ERROR", "EXPIRED"):
                raise RuntimeError(f"Conteneur {conteneur} en erreur ({etat})")
            time.sleep(5)
        raise RuntimeError(f"Conteneur {conteneur} pas prêt après 150 s")

    def publier(self, post: dict, urls: list[str]) -> str:
        legende = legende_complete(post)
        if len(urls) == 1:
            conteneur = requete(f"{self.base}/{self.id}/media", "POST",
                                {"image_url": urls[0], "caption": legende, "access_token": self.jeton})["id"]
        else:
            enfants = []
            for url in urls[:10]:
                enfant = requete(f"{self.base}/{self.id}/media", "POST",
                                 {"image_url": url, "is_carousel_item": "true", "access_token": self.jeton})["id"]
                self.attendre(enfant)
                enfants.append(enfant)
            conteneur = requete(f"{self.base}/{self.id}/media", "POST",
                                {"media_type": "CAROUSEL", "children": ",".join(enfants),
                                 "caption": legende, "access_token": self.jeton})["id"]
        self.attendre(conteneur)
        return requete(f"{self.base}/{self.id}/media_publish", "POST",
                       {"creation_id": conteneur, "access_token": self.jeton})["id"]


# ---------- Fiche Google (Business Profile) ----------

class FicheGoogle:
    def __init__(self):
        jeton = requete(os.environ.get("GOOGLE_TOKEN_URL", "https://oauth2.googleapis.com/token"), "POST", {
            "client_id": os.environ["GBP_CLIENT_ID"], "client_secret": os.environ["GBP_CLIENT_SECRET"],
            "refresh_token": os.environ["GBP_REFRESH_TOKEN"], "grant_type": "refresh_token"})["access_token"]
        self.entetes = {"Authorization": f"Bearer {jeton}"}
        hote = os.environ.get("GBP_BASE_URL", "https://mybusiness.googleapis.com/v4")
        self.base = (f"{hote}/accounts/{os.environ['GBP_ACCOUNT_ID']}"
                     f"/locations/{os.environ['GBP_LOCATION_ID']}/localPosts")

    @staticmethod
    def resume(post: dict) -> str:
        """Légende sans la ligne anglaise ni l'appel « lien en bio », 1 500 caractères au plus."""
        lignes = [l for l in post["legende"].splitlines()
                  if not l.startswith("EN:") and "lien en bio" not in l.lower()]
        return re.sub(r"\n{3,}", "\n\n", "\n".join(lignes)).strip()[:1500]

    def deja_publies(self) -> set[str]:
        rep = requete(f"{self.base}?pageSize=20", entetes=self.entetes)
        return {cle(p.get("summary", "")) for p in rep.get("localPosts", [])}

    def publier(self, post: dict, urls: list[str]) -> str:
        corps = {"languageCode": "fr", "topicType": "STANDARD", "summary": self.resume(post),
                 "media": [{"mediaFormat": "PHOTO", "sourceUrl": urls[0]}]}
        lien = os.environ.get("LIEN_RESERVATION")
        if lien:
            corps["callToAction"] = {"actionType": "BOOK", "url": lien}
        return requete(self.base, "POST", json_corps=corps, entetes=self.entetes).get("name", "?")


# ---------- programme ----------

def main() -> int:
    forcee = os.environ.get("MAINTENANT")  # pour les essais : 2027-01-07T18:05
    maintenant = datetime.fromisoformat(forcee).replace(tzinfo=PARIS) if forcee else datetime.now(PARIS)
    candidats = posts_a_publier(maintenant)
    journal(f"{maintenant:%Y-%m-%d %H:%M} (Paris) : {len(candidats)} post(s) dans la fenêtre de publication.")
    if not candidats:
        return 0

    canaux = []
    if os.environ.get("IG_ACCESS_TOKEN"):
        canaux.append(("instagram", lambda: Instagram(os.environ["IG_ACCESS_TOKEN"], os.environ.get("IG_USER_ID"))))
    else:
        journal("Instagram : pas de jeton (secret IG_ACCESS_TOKEN). Rien ne sera publié sur Instagram.")
    if all(os.environ.get(k) for k in ("GBP_CLIENT_ID", "GBP_CLIENT_SECRET", "GBP_REFRESH_TOKEN",
                                        "GBP_ACCOUNT_ID", "GBP_LOCATION_ID")):
        canaux.append(("google", FicheGoogle))
    else:
        journal("Fiche Google : pas encore branchée (secrets GBP_*).")

    if SIMULATION or not canaux:
        for post in candidats:
            journal(f"[simulation] {post['id']} : {len(post['slides'])} visuel(s), canaux {post.get('canaux')}")
            for url in url_visuels(post):
                journal(f"   {url}")
        return 0

    erreurs = 0
    for nom, fabrique in canaux:
        try:
            canal = fabrique()
            deja = canal.deja_publies()
            cle_post = (lambda p: cle(FicheGoogle.resume(p))) if nom == "google" else (lambda p: cle(p["legende"]))
            a_faire = [p for p in candidats if nom in p.get("canaux", ["instagram"]) and cle_post(p) not in deja]
            if not a_faire:
                journal(f"{nom} : rien de nouveau à publier.")
                continue
            post = a_faire[0]
            urls = url_visuels(post)
            for url in urls:
                verifier_url(url)
            identifiant = canal.publier(post, urls)
            journal(f"{nom} : publié {post['id']} ({identifiant}).")
        except Exception as erreur:  # un canal en panne ne bloque pas l'autre
            erreurs += 1
            journal(f"{nom} : ÉCHEC, {erreur}")
    return 1 if erreurs else 0


if __name__ == "__main__":
    sys.exit(main())
