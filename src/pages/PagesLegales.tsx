import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';

// Pages légales du site (en français, langue de référence).
// À compléter si besoin : numéro SIRET et numéro d'enregistrement du meublé de tourisme.

function Bloc({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="font-latienne text-3xl text-warm-brown mb-3">{titre}</h2>
      <div className="space-y-2 text-warm-brown/90 leading-relaxed">{children}</div>
    </section>
  );
}

function Cadre({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <main className="pt-28 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
        <h1 className="font-playfair text-4xl md:text-5xl font-bold text-warm-brown mb-10">{titre}</h1>
        {children}
        <p className="mt-10 text-sm text-soft-green">Dernière mise à jour : décembre 2026.</p>
      </div>
    </main>
  );
}

export function MentionsLegales() {
  return (
    <Cadre titre="Mentions légales">
      <SEO title="Mentions légales - La Falescale" description="Mentions légales du site du gîte La Falescale à Yvoire." />
      <Bloc titre="Éditeur du site">
        <p>Le site lafalescale.fr est édité par Quentin Daudin et Taïna Griscom, propriétaires du gîte La Falescale, location saisonnière d'un meublé de tourisme.</p>
        <p>130 rue des Bouchets, 74140 Yvoire, France</p>
        <p>Téléphone : <a className="lien" href="tel:+33664498423">+33 6 64 49 84 23</a></p>
        <p>E-mail : <a className="lien" href="mailto:contact@lafalescale.fr">contact@lafalescale.fr</a></p>
        <p>Directeur de la publication : Quentin Daudin.</p>
      </Bloc>
      <Bloc titre="Hébergement">
        <p>Le site est hébergé par Google Cloud, Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irlande. Les serveurs utilisés sont situés en Europe (Belgique).</p>
      </Bloc>
      <Bloc titre="Propriété des contenus">
        <p>Les textes, photographies du gîte, le logo et les illustrations de Taïna Griscom appartiennent à leurs auteurs. Toute reproduction sans autorisation écrite est interdite.</p>
        <p>Certaines photographies de la page Ski & Hiver proviennent de la banque d'images Pexels. Les cartes utilisent les données © des contributeurs OpenStreetMap. Les avis cités sont des extraits d'avis publiés par nos voyageurs sur Airbnb.</p>
      </Bloc>
      <Bloc titre="Données personnelles">
        <p>Voir la page <Link className="lien" to="/confidentialite">Confidentialité</Link>.</p>
      </Bloc>
    </Cadre>
  );
}

export function Confidentialite() {
  return (
    <Cadre titre="Confidentialité">
      <SEO title="Confidentialité - La Falescale" description="Comment le site du gîte La Falescale traite vos données personnelles." />
      <Bloc titre="Qui traite vos données">
        <p>Quentin Daudin et Taïna Griscom, hôtes du gîte La Falescale, 130 rue des Bouchets, 74140 Yvoire. Contact : <a className="lien" href="mailto:contact@lafalescale.fr">contact@lafalescale.fr</a>.</p>
      </Bloc>
      <Bloc titre="Les données collectées">
        <p>Uniquement celles que vous saisissez dans le formulaire de contact : nom, e-mail, téléphone (facultatif), dates de séjour souhaitées, nombre de personnes et message. Le site ne vous demande de créer aucun compte.</p>
      </Bloc>
      <Bloc titre="Pourquoi">
        <p>Pour répondre à votre demande et préparer votre séjour. Ce traitement repose sur les mesures précontractuelles prises à votre demande (article 6.1.b du RGPD).</p>
      </Bloc>
      <Bloc titre="Qui y a accès">
        <p>Nous seuls. Le formulaire passe par le service Web3Forms, qui nous transmet votre message par e-mail. Vos données ne sont ni vendues ni utilisées à des fins publicitaires.</p>
      </Bloc>
      <Bloc titre="Combien de temps">
        <p>Le temps de traiter votre demande et votre séjour, puis au plus 3 ans après notre dernier échange.</p>
      </Bloc>
      <Bloc titre="Cookies et services extérieurs">
        <p>Le site ne dépose aucun cookie publicitaire ni de mesure d'audience. Les cartes affichent des fonds de carte OpenStreetMap : leur affichage transmet votre adresse IP aux serveurs d'OpenStreetMap, comme pour toute image chargée depuis un autre site.</p>
      </Bloc>
      <Bloc titre="Vos droits">
        <p>Vous pouvez demander l'accès à vos données, leur correction ou leur suppression, ou vous opposer à leur utilisation, en écrivant à <a className="lien" href="mailto:contact@lafalescale.fr">contact@lafalescale.fr</a>. Vous pouvez aussi adresser une réclamation à la CNIL (cnil.fr).</p>
      </Bloc>
    </Cadre>
  );
}

export function PageIntrouvable() {
  return (
    <Cadre titre="Page introuvable">
      <SEO title="Page introuvable - La Falescale" description="Cette page n'existe pas." noindex />
      <p className="text-warm-brown text-lg mb-6">Cette page n'existe pas ou a été déplacée.</p>
      <Link to="/" className="btn btn-primaire">Revenir à l'accueil</Link>
    </Cadre>
  );
}
