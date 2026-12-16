import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { PRIX_NUIT } from './tarifs';

const resources = {
  fr: {
    translation: {
      avis: {
        titre: "Ce qu'en disent nos voyageurs",
        note: "5,0 sur 5 sur Airbnb, 21 avis",
        badge: "Coup de cœur voyageurs : parmi les 1 % de logements préférés sur Airbnb",
        lien: "Lire tous les avis sur Airbnb",
        traduit: "",
        liste: [
          { texte: "Deux nuits très agréables dans ce logement impeccable, cosy et fidèle aux photos. Tout est bien pensé et bien équipé, on s'y sent vite comme à la maison.", nom: "Nicolas", date: "octobre 2026" },
          { texte: "L'appartement est charmant, propre, neuf, cosy et conforme aux photos. La cuisine est très fonctionnelle et bien équipée ; la literie très confortable.", nom: "Francoise", date: "octobre 2026" },
          { texte: "Nous avons passé un superbe séjour, le logement est bien équipé et agréablement aménagé.", nom: "Lucile", date: "novembre 2026" },
          { texte: "Vraiment top ! Logement agréable et propre, et fonctionnel. Notre prochaine visite à Yvoire se fera dans ce même logement si bien sûr il est dispo !", nom: "Virginia", date: "octobre 2026" }
        ]
      },
      faq: {
        titre: "Questions fréquentes",
        liste: [
          { q: "Comment se passe la réservation ?", r: "Choisissez vos dates dans le calendrier et envoyez votre demande. Nous vous confirmons la disponibilité sous 24 h, puis un acompte de 30 % valide la réservation." },
          { q: "Y a-t-il une durée minimum ?", r: "Oui, 2 nuits minimum." },
          { q: "Puis-je annuler ?", r: "L'annulation est gratuite jusqu'à 30 jours avant l'arrivée. Entre 30 et 15 jours, 50 % sont remboursés ; à moins de 15 jours, rien n'est remboursé. En cas de circonstances exceptionnelles, nous étudions chaque demande." },
          { q: "À quelle heure arriver et partir ?", r: "Arrivée à partir de 15 h, départ avant 11 h. Nous vous envoyons les instructions d'arrivée avant votre séjour." },
          { q: "Y a-t-il des frais en plus du prix de la nuit ?", r: "Des frais de ménage de 30 € par séjour, et la taxe de séjour de 2 € par personne et par nuit." },
          { q: "Le linge de maison est-il fourni ?", r: "Oui, les draps et les serviettes sont inclus." },
          { q: "Peut-on venir avec un animal ?", r: "Oui, sur demande et avec un supplément. Écrivez-nous avant de réserver." },
          { q: "Où se garer ?", r: "Une place de parking privée et gratuite vous attend au gîte. Le village d'Yvoire est piéton." }
        ]
      },
      barreReservation: {
        aPartirDe: "À partir de",
        prix: "{{prix}} € la nuit",
        bouton: "Voir les dates"
      },
      carte: {
        cliquerPourZoomer: "Cliquez sur la carte pour zoomer, ou utilisez Ctrl + molette",
        deuxDoigts: "Utilisez deux doigts pour déplacer la carte"
      },
      // Navigation / Menu (toujours label à la racine)
      accueil: 'Accueil',
      gite: 'Le Gîte',
      activites: 'Activités',
      ski: 'Ski & Hiver',
      acces: 'Accès',
      reserver: 'Réserver',
      contact: 'Contact',

      // Bloc ACTIVITÉS (page)
      activitesPage: {
        header: {
          title: "Activités",
          subtitle: "Sur place, au village et autour du Léman"
        },
        onSite: {
          title: "Activités sur place",
          subtitle: "Détente et loisirs à Yvoire directement depuis votre gîte",
          categories: ["Tous", "Sport", "Détente", "Famille"],
          optionnel: "Optionnel",
          compris: "Inclus",
          surDemande: "Sur demande",
          allTrails: "Voir les itinéraires sur AllTrails",
          komoot: "Voir les itinéraires sur Komoot",
          bikePoetic: "Balade entre lac et montagne avec 2 vélos adultes inclus",
          bikeCaution: "* Caution de 50€/vélo",
          list: [
            { icon: "baignade", title: "Baignade", description: "Plongez dans les eaux cristallines du Léman, à deux pas du gîte.", disponibilite: true, category: "Détente" },
            { icon: "snorkeling", title: "Snorkeling", description: "Découvrir les secrets sous-marins du Léman avec masque Decathlon à disposition", disponibilite: true, category: "Sport" },
            { icon: "velo", title: "Vélos", description: "Balade entre lac et montagnes. Deux vélos adultes à disposition.", disponibilite: true, category: "Sport" },
            { icon: "randonnee", title: "Randonnée", description: "Évasion entre nature et patrimoine. Sentiers accessibles depuis le gîte.", disponibilite: true, category: "Sport" },
            { icon: "tennis", title: "Tennis", description: "Court de tennis à 15 min à pied et raquettes à disposition.", disponibilite: true, category: "Sport" },
            { icon: "badminton", title: "Badminton", description: "Filet et raquettes à disposition pour des échanges sportifs.", disponibilite: true, category: "Sport" },
            { icon: "jeux", title: "Jeux de société", description: "Sélection de jeux pour petits et grands.", disponibilite: true, category: "Famille" },
            { icon: "barbecue", title: "Barbecue", description: "Barbecue à dispo pour vos soirées grillades.", disponibilite: true, category: "Famille" },
            { icon: "kayak", title: "Kayak", description: "Explore le lac Léman à votre rythme. Kayaks disponibles sur demande.", option: true, category: "Sport" },
            { icon: "paddle", title: "Paddle", description: "Stand-up paddle pour découvrir le lac en toute tranquillité.", option: true, category: "Sport" }
          ]
        },
        poiSection: {
          title: "Points d'intérêt à proximité",
          subtitle: "Explorez les trésors d’Yvoire et de ses environs",
          filters: [
            { id: "all", label: "Tout voir", icon: "" },
            { id: "restaurant", label: "Restaurants", icon: "" },
            { id: "detente", label: "Détente", icon: "" },
            { id: "culture", label: "Culture", icon: "" },
            { id: "nature", label: "Nature", icon: "" },
            { id: "activite", label: "Activités", icon: "" }
          ],
          map: { centerHome: "Recentrer sur le gîte" },
          popup: {
            yourGiteTitle: "Votre Gîte – La Falescale",
            yourGiteHome: "C’est chez vous !",
            yourGiteDesc: "Gîte de charme aux portes d'Yvoire pour 2 à 4 personnes.\nCadre bucolique & accès direct au lac.",
            seeGitePage: "Voir la page du gîte",
            call: "06 64 49 84 23"
          },
          voirPlus: "Voir les {{n}} autres lieux",
          voirMoins: "Afficher moins",
          gmapsItineraire: "Itinéraire Google Maps",
          website: "Site web"
        },
        poiList: [
          { id: 1, nom: "Château d'Yvoire", type: "culture", distance: "450m", description: "Château médiéval du 14ᵉ siècle.", rating: 4.6 },
          { id: 2, nom: "Jardin des Cinq Sens", type: "nature", distance: "400m", description: "Une promenade sensorielle étonnante à la découverte du monde végétal.", rating: 4.3 },
          { id: 3, nom: "Pizzeria La Dîme", type: "restaurant", distance: "250m", description: "Pizzas cuites au feu de bois.", rating: 4.4, website: "https://www.la-dime-yvoire.fr", phone: "+33 04 50 72 89 87" },
          { id: 4, nom: "Plage de la Garritte", type: "detente", distance: "100m", description: "Agréable pelouse et plage de galets.", rating: 4.0 },
          { id: 5, nom: "Port de plaisance", type: "activite", distance: "500m", description: "Location de bateaux et excursions vers/depuis Genève, Lausanne et Nyon.", rating: 4.8 },
          { id: 6, nom: "Domaine de Rovorée", type: "nature", distance: "1,2km", description: "Un domaine de 24 hectares entre lac, forêt et culture, accessible à pied ou vélo", rating: 4.6 },
          { id: 7, nom: "Restaurant Le Vieux Logis", type: "restaurant", distance: "250m", description: "Cuisine traditionnelle et locale de qualité.", rating: 4.1, website: "https://restaurantlevieuxlogis.fr", phone: "+33 4 50 72 80 24" },
          { id: 8, nom: "Église St-Pancrace", type: "culture", distance: "300m", description: "Église médiévale emblématique d’Yvoire, au clocher étincelant.", rating: 4.5 },
          { id: 9, nom: "Restaurant du Port", type: "restaurant", distance: "400m", description: "Vue lac, cuisine du terroir et saveurs authentiques.", rating: 4.4, website: "https://restaurantduport-yvoire.fr", phone: "+33 4 50 72 80 17" },
          { id: 10, nom: "Plage du Domaine de Rovorée", type: "detente", distance: "1,7km", description: "Plage discrète et nature à 30 min de marche.", rating: 4.8 },
          { id: 11, nom: "Plage des canards", type: "detente", distance: "600m", description: "Plage secrète, difficile d’accès à pied, mais magique par les eaux du Léman. Demander des conseils pour l'accès.", rating: 4.3, "hasItinerary": false },
          { id: 12, nom: "Plage d'Excenevex", type: "detente", distance: "4,4km", description: "Unique plage de sable fin du Léman et ambiance estivale.", rating: 4.4 },
          { id: 13, nom: "Espace boisé des Bouchets", type: "nature", distance: "20m", description: "Espace boisé avec pelouse et tables, idéal pour pique-niquer et se reposer.", rating: 5 },
          { id: 14, nom: "Le Bateau Ivre", type: "restaurant", distance: "300m", description: "Bistrot chaleureux, cuisine du marché et produits locaux au cœur du village.", rating: 4.6, website: "https://www.restaurant-lebateauivre.com/", phone: "+33 4 50 72 81 84" },
          { id: 15, nom: "La Traboule", type: "restaurant", distance: "260m", description: "Cadre médiéval, cuisine raffinée et terrasse pleine de charme au cœur d’Yvoire.", rating: 4.6, website: "https://la-traboule.fr/", phone: "+33 4 50 72 83 73" },
          { id: 22, nom: "Les Jardins du Léman", type: "restaurant", distance: "300m", description: "Table gastronomique au cœur du bourg, grande terrasse avec vue sur le château et le Léman.", website: "https://lesjardinsduleman.com/", phone: "+33 4 50 72 80 32" },
          { id: 16, nom: "Espace multisports", type: "activite", distance: "1.2km", description: "Plateau multisports (football, basket, tennis, ping-pong, skate), jeux pour enfants", rating: 4.6 },
          { id: 17, nom: "Bois de Feycler", type: "nature", distance: "1,0km", description: "Un bois accessible avec circuits de randonnée et VTT pour tous les niveaux", rating: 5 },
          { id: 18, nom: "Musée romain de Nyon", type: "culture", distance: "20 min (bateau)", description: "Musée archéologique présentant les vestiges de la ville romaine de Noviodunum.", rating: 4.5, website: "https://www.mrn.ch" },
          { id: 19, nom: "Musée de Prangins", type: "culture", distance: "30 min (bateau + bus)", description: "Musée national suisse, le plus grand château du 18e siècle ouvert au public en Suisse.", rating: 4.6, website: "https://www.chateaudeprangins.ch" },
          { id: 20, nom: "Les Thermes d'Évian", type: "detente", distance: "25 km", description: "Espace bien-être, spa et soins thermaux face au lac Léman.", rating: 4.5, website: "https://www.lesthermesevian.com/" },
          { id: 21, nom: "Spa de la Villa Cécile", type: "detente", distance: "300m", description: "Hôtel 4 étoiles avec spa, hammam, jacuzzi et soins de bien-être à Yvoire.", rating: 4.6, website: "https://www.villacecile.com/" }
        ],
        excursionsSection: {
          title: "Excursions recommandées",
          subtitle: "Découvrez la région depuis Yvoire",
          list: [
            {
              titre: "Genève",
              distance: "45 min en voiture",
              image: "https://images.pexels.com/photos/11277773/pexels-photo-11277773.jpeg?auto=compress&cs=tinysrgb&w=600",
              description: "Ville cosmopolite, jet d’eau."
            },
            {
              titre: "Annecy",
              distance: "1 h en voiture",
              image: "https://images.pexels.com/photos/12780893/pexels-photo-12780893.jpeg?auto=compress&cs=tinysrgb&w=600",
              description: "Venise des Alpes, lac cristallin."
            },
            {
              titre: "Chamonix",
              distance: "1 h 30 en voiture",
              image: "https://images.pexels.com/photos/12358219/pexels-photo-12358219.jpeg?auto=compress&cs=tinysrgb&w=600",
              description: "Mont-Blanc et randonnées."
            }
          ]
        }


      },

      // Ski Page
      skiPage: {
        header: {
          title: "Votre Camp de Base Hivernal",
          subtitle: "Une station différente chaque jour, selon la neige"
        },
        concept: {
          title: "Yvoire : Le choix stratégique",
          p1: "Pourquoi s'enfermer dans une seule station quand on peut toutes les avoir à portée de main ? En séjournant à La Falescale, vous faites le choix de la liberté.",
          p2: "Selon l'enneigement, la météo ou votre niveau, optez pour les pistes familiales de la Vallée Verte à 30 minutes, ou partez à l'assaut des immenses domaines des Portes du Soleil et du Grand Massif."
        },
        resorts: {
          title: "Les stations à proximité",
          subtitle: "Temps de route réels depuis le gîte",
          mapCenter: "Recentrer sur Yvoire",
          valleeVerte: "Vallée Verte",
          portesDuSoleil: "Portes du Soleil",
          grandMassif: "Grand Massif",
          pisteMap: "Plan des pistes",
          skipass: "Tarifs forfaits",
          itinerary: "Itinéraire",
          list: [
            { id: 1, name: "Les Habères", domain: "Vallée Verte", time: "35 min", desc: "Station familiale par excellence, idéale pour les débutants et les enfants.", lat: 46.242, lng: 6.452, mapUrl: "https://www.skiresort.fr/domaine-skiable/hirmentaz-les-haberes-bellevaux-habere-poche/plan-pistes/", skipassUrl: "https://leshaberes.com/hiver-j-achete-mon-forfait", skiresortUrl: "https://www.skiresort.fr/domaine-skiable/hirmentaz-les-haberes-bellevaux-habere-poche/" },
            { id: 2, name: "Hirmentaz", domain: "Vallée Verte", time: "40 min", desc: "Domaine convivial relié aux Habères, parfait pour une journée tranquille.", lat: 46.255, lng: 6.488, mapUrl: "https://www.skiresort.fr/domaine-skiable/hirmentaz-les-haberes-bellevaux-habere-poche/plan-pistes/", skipassUrl: "https://hirmentaz-bellevaux.com/tarifs_forfaits.cgi?type=alpin", skiresortUrl: "https://www.skiresort.fr/domaine-skiable/hirmentaz-les-haberes-bellevaux-habere-poche/" },
            { id: 3, name: "Sommand / Praz de Lys", domain: "Massif du Giffre", time: "1h 00", desc: "Superbe plateau ensoleillé, idéal pour le ski alpin et le ski de fond.", lat: 46.166, lng: 6.550, mapUrl: "https://www.skiresort.fr/domaine-skiable/praz-de-lys-sommand-taninges-mieussy/plan-pistes/", skipassUrl: "https://espacedeslys.com/fr/", skiresortUrl: "https://www.skiresort.fr/domaine-skiable/praz-de-lys-sommand-taninges-mieussy/" },
            { id: 4, name: "Les Gets", domain: "Portes du Soleil", time: "55 min", desc: "Le charme authentique et l'accès direct à l'un des plus grands domaines du monde.", lat: 46.158, lng: 6.670, mapUrl: "https://www.skiresort.fr/domaine-skiable/les-portes-du-soleil-morzine-avoriaz-les-gets-chatel-morgins-champery/plan-pistes/", skipassUrl: "https://www.morzine-avoriaz.com/decouvrir/hiver/ski-alpin/forfaits/domaine-morzine-les-gets/", skiresortUrl: "https://www.skiresort.fr/domaine-skiable/les-portes-du-soleil-morzine-avoriaz-les-gets-chatel-morgins-champery/" },
            { id: 5, name: "Morzine", domain: "Portes du Soleil", time: "55 min", desc: "L'effervescence d'une grande station et des pistes pour tous les niveaux.", lat: 46.179, lng: 6.709, mapUrl: "https://www.skiresort.fr/domaine-skiable/les-portes-du-soleil-morzine-avoriaz-les-gets-chatel-morgins-champery/plan-pistes/", skipassUrl: "https://www.morzine-avoriaz.com/decouvrir/hiver/ski-alpin/forfaits/domaine-morzine-les-gets/", skiresortUrl: "https://www.skiresort.fr/domaine-skiable/les-portes-du-soleil-morzine-avoriaz-les-gets-chatel-morgins-champery/" },
            { id: 6, name: "Samoëns", domain: "Grand Massif", time: "1h 10", desc: "Accès rapide au Grand Massif via le Grand Massif Express.", lat: 46.083, lng: 6.728, mapUrl: "https://www.skiresort.fr/domaine-skiable/le-grand-massif-flaine-les-carroz-morillon-samoens-sixt/plan-pistes/", skipassUrl: "https://www.samoens.com/forfaits-de-ski/", skiresortUrl: "https://www.skiresort.fr/domaine-skiable/le-grand-massif-flaine-les-carroz-morillon-samoens-sixt/" }
          ]
        },
        logistics: {
          title: "Logistique & Confort",
          subtitle: "Tout est pensé pour les skieurs",
          items: [
            { icon: "Snowflake", title: "Stockage matériel", desc: "Espace sécurisé pour ranger vos skis et snowboards après votre journée." },
            { icon: "Coffee", title: "Petit-déjeuner matinal", desc: "Cuisine toute équipée pour préparer un bon petit-déjeuner avant d'être le premier sur les pistes." },
            { icon: "Car", title: "Parking facile", desc: "Place de parking privée juste devant le gîte pour charger/décharger facilement." }
          ]
        },
        apresSki: {
          title: "L'Après-Ski apaisant",
          p1: "Fuyez l'effervescence et les bouchons des stations en fin de journée. Retrouvez le calme absolu du village médiéval d'Yvoire.",
          p2: "Profitez d'une vue apaisante sur le lac Léman aux couleurs d'hiver, détendez-vous dans un cadre chaleureux, et terminez la journée autour d'une bonne raclette ou fondue savoyarde dans le confort du gîte."
        },
        cta: {
          title: "Prêt à dévaler les pistes ?",
          desc: "Réservez votre camp de base à Yvoire et profitez du meilleur des Alpes en toute liberté.",
          reserver: "Réserver maintenant",
          contact: "Nous contacter"
        }
      },

      // Footer
      footer: {
        desc: "Gîte de charme à Yvoire, pour 2 à 4 personnes,\nà 100m de la plage du lac Léman.\nUn havre de paix à Yvoire au bord du Léman.",
        navigation: "Navigation",
        nav: {
          accueil: "Accueil",
          gite: "Le Gîte",
          activites: "Activités",
          ski: "Ski & Hiver",
          acces: "Accès",
          reservation: "Réservation",
          contact: "Contact"
        },
        contact: "Contact",
        address: {
          line1: "Yvoire, Haute-Savoie",
          line2: "À 100m de la plage"
        },
        phone: "+33 6 64 49 84 23",
        email: "contact@lafalescale.fr",
        rights: "Tous droits réservés.",
        mentions: "Mentions légales",
        confidentialite: "Confidentialité"
      },

      // Home page
      home: {
        hero: {
          title: "La Falescale",
          subtitle: "Un havre de paix à Yvoire au bord du Léman",
          desc: "Gîte de charme à Yvoire, pour 2 à 4 personnes, à 100m de la plage",
          button: "Voir les disponibilités",
          priceFrom: "Dès {{prix}} € la nuit",
          guests: "pour 2 à 4 personnes",
          alt: "Le lac Léman vu de la plage, à 100 m du gîte La Falescale"
        },
        hosts: {
          title: "Quentin & Taïna, vos hôtes",
          text: "Nous habitons la maison et vous accueillons nous-mêmes. Une question avant ou pendant votre séjour ? Écrivez-nous ou appelez-nous sur WhatsApp : nous répondons vite.",
          button: "Nous contacter",
          alt: "Quentin et Taïna, vos hôtes à La Falescale"
        },
        features: [
          { icon: "MapPin", text: "À 100m de la plage" },
          { icon: "Castle", text: "Aux portes d'Yvoire" },
          { icon: "Sparkles", text: "Lieu romantique & calme" },
          { icon: "Gamepad2", text: "Jeux et activités en famille" },
          { icon: "Wifi", text: "Wi-Fi gratuit" },
          { icon: "Car", text: "Parking privé" }
        ],
        gallery: {
          title: "Découvrez notre gîte",
          subtitle: "Un cadre authentique et chaleureux à Yvoire au bord du lac Léman",
          button: "Voir toutes les photos",
          altSalon: "Le salon du gîte, canapé blanc et touches de rouge",
          altChambre: "La chambre avec lit double",
          altJardin: "Table dressée dans le jardin"
        },
        activities: {
          title: "Nos activités",
          subtitle: "Détente et aventure aux portes de la cité médiévale d'Yvoire",
          items: [
            { title: "Baignade", status: "compris", icone: "baignade" },
            { title: "Vélo", status: "compris", icone: "velo" },
            { title: "Jeux de société", status: "compris", icone: "jeux" },
            { title: "Kayak", status: "optionnel", icone: "kayak" }
          ],
          button: "Découvrir toutes les activités"
        },
      },

      //Le Gite
      leGite: {
        header: {
          title: "Le Gîte",
          desc: "Un appartement chaleureux de 50 m², à 100 m du lac"
        },
        ambiance: {
          title: "Une ambiance authentique",
          p1: "Bienvenue à <span class='font-latienne text-2xl px-1 text-savoyard'>La Falescale</span>, un lieu où l'histoire locale et la douceur de vivre lémanique se rencontrent. Son nom est un clin d'œil à la falaise escarpée qui vous guidera, à travers le parc des Bouchets, vers la plage de la Guaritte située à seulement 100 mètres en contrebas.",
          p2: "Notre gîte est idéalement situé aux portes d'Yvoire. Séjourner juste à l'extérieur des remparts vous garantit une tranquillité précieuse, tout en vous offrant un accès immédiat à cette cité médiévale d'exception, classée parmi les Plus Beaux Villages de France. Les lieux sont chargés d'histoire : si les rives du lac portent les discrètes traces d'une occupation dès l'époque romaine, c'est véritablement au Moyen Âge que le village forge son identité. En 1306, le comte Amédée V de Savoie décide de métamorphoser ce petit bourg de pêcheurs en une puissante forteresse militaire pour contrôler la navigation sur le Léman. Aujourd'hui, flâner dans la cité, c'est remonter plus de sept siècles d'histoire.",
          p3: "C'est à deux pas de ce patrimoine remarquable que la famille Gervais, issue des premières familles de la région, a fait construire la maison dans les années 60. Son architecture typique a été pensée pour traverser le temps. Son toit si caractéristique, avec ses demi-pans conçus pour affronter les vents du lac, et ses charmants détails rouges habillant la charpente et les volets, lui confèrent une identité forte et chaleureuse et sont un hommage direct aux couleurs du drapeau de la Haute-Savoie.",
          p4: "À l'extérieur, l'héritage des anciens maîtres des lieux perdure. Amoureux de la botanique, ils ont laissé derrière eux un jardin romantique, véritable havre de paix où s'épanouissent de multiples variétés de fleurs. Aux beaux jours, vous y découvrirez des rosiers éclatants qui embaument l'air de leurs doux parfums.",
          p5: "À l'intérieur de l'appartement, nous avons eu à cœur de préserver l'âme de la maison tout en la réinventant. Les tons rouge et blanc, rappelant l'architecture extérieure, s'y marient harmonieusement. Pour éveiller l'espace, nous y avons insufflé une touche de modernité inspirée de la tendance Dopamine décor. Ce parti pris joyeux s'accompagne de quelques créations de Taïna Griscom, votre hôte. Ses collages, dessins et planches de bande dessinée s'invitent sur les murs, apportant une touche personnelle, douce et poétique aux différentes pièces.",
          p6: "Que ce soit pour plonger dans l'histoire de la cité médiévale, profiter d'une baignade estivale rafraîchissante, ou savourer un pique-nique à l'ombre dans le parc verdoyant situé juste de l'autre côté de la rue, les possibilités d'évasion sont nombreuses. Vous pourrez tout aussi bien partir vous ressourcer lors de belles balades à pied ou à vélo à travers les bois et la nature verdoyante qui entourent le village, rejoindre rapidement les pistes de ski en hiver, ou même vous élancer en parapente pour admirer la région depuis les sommets voisins. Votre escale commence ici.",
          readMore: "Lire la suite",
          readLess: "Voir moins"
        },
        plan: {
          title: "Plan du gîte",
          desc: "Appartement de 50m² pour 2 à 4 personnes, tout de plain-pied au rez-de-jardin",
          groundfloor: "Espaces intérieurs",
          floor: "Espace extérieur",
          list1: [
            "Salon de 20m² avec écran plat",
            "Cuisine tout équipée avec lave-linge",
            "Salle de bain avec WC",
            "Chambre avec lit double (ou configuration 2 lits simples)"
          ],
          list2: [
            "Accès direct au jardin",
            "Table extérieure"
          ]
        },
        interieurs: {
          title: "Équipements intérieurs",
          desc: "Tout le confort moderne dans un cadre authentique",
          items: [
            {
              icon: "Bed",
              title: "Chambre",
              description: "Lit double ou 2 lits simples"
            },
            {
              icon: "Sofa",
              title: "Salon",
              description: "Canapé convertible 2 places avec matelas"
            },
            {
              icon: "Tv",
              title: "Divertissement",
              description: "TV écran plat, Console rétro, livres"
            },
            {
              icon: "Wifi",
              title: "Connexion",
              description: "Wi-Fi haut débit gratuit"
            },
            {
              icon: "Utensils",
              title: "Cuisine équipée",
              description: "Four, micro-ondes, réfrigérateur"
            },
            {
              icon: "WashingMachine",
              title: "Buanderie",
              description: "Lave-linge et sèche-linge à disposition"
            },
            {
              icon: "Coffee",
              title: "Petit-déjeuner",
              description: "Machine à café, grille-pain, bouilloire"
            }
          ]
        },
        exterieurs: {
          title: "Espaces extérieurs",
          desc: "Profitez de la nature et de la vue exceptionnelle sur le lac",
          items: [
            {
              icon: "Waves",
              title: "Accès lac",
              description: "Plage à 100m"
            },
            {
              icon: "Car",
              title: "Parking",
              description: "Place de parking privée avec prise électrique"
            },
            {
              icon: "Sun",
              title: "Table extérieure",
              description: "Espace extérieur aménagé"
            },
            {
              icon: "Flower2",
              title: "Jardin fleuri",
              description: "Espace vert privatif, barbecue"
            }
          ]
        },
        galerie: {
          title: "Galerie photos",
          desc: "Découvrez chaque espace de notre gîte de charme",
          // Les images/alt peuvent rester fixes ou être traduits :
          photos: [
            { src: "sejour.jpg", alt: "Salon principal" },
            { src: "chambre.jpg", alt: "Cuisine équipée" },
            { src: "Photo_maison.jpg", alt: "Chambre principale" },
            { src: "sejour.jpg", alt: "Salle de bain" },
            { src: "chambre.jpg", alt: "Terrasse vue lac" },
            { src: "Photo_maison.jpg", alt: "Espace extérieur" }
          ]
        },
        cta: {
          title: "Prêt pour votre séjour ?",
          desc: "Réservez dès maintenant votre escapade dans notre gîte de charme et créez des souvenirs inoubliables au bord du lac Léman",
          reserver: "Réserver maintenant",
          contact: "Nous contacter"
        }
      },
      //Accès
      accesPage: {
        header: {
          title: "Comment nous rejoindre",
          subtitle: "En voiture, en train, en bus ou en bateau"
        },
        localisation: {
          title: "Notre localisation",
          desc: "Yvoire, Haute-Savoie, France - Au bord du lac Léman",
          popup: {
            title: "Votre Gîte – La Falescale",
            home: "C’est chez vous !",
            desc: "Gîte chaleureux pour 2 à 4 personnes.\nTerrasse panoramique & accès direct au lac.",
            seeGite: "Voir la page du gîte",
            phone: "+33 6 64 49 84 23"
          },
          openGmaps: "Ouvrir dans Google Maps"
        },
        transport: {
          title: "Comment venir facilement à Yvoire ?",
          voiture: {
            title: "En voiture",
            infos: [
              "Genève centre : <b>30-40 min</b> (25 km par la D1005)",
              "Aéroport Genève : <b>50 min</b>",
              "Annecy : <b>50-55 min</b> (via A410/D1005)",
              "Lyon : <b>2 h</b> (A40 sortie 13 Bellegarde)",
              "Village piéton, parking privé <b>gratuit (1 place)</b>"
            ],
            itineraire: "Calculer mon itinéraire"
          },
          train: {
            title: "Train + bateau",
            infos: [
              "Train Genève-Cornavin → Nyon (IR15/95/RE33, toutes 10-15 min)",
              "Bateau Nyon → Yvoire (ligne CGN N3, traversée 20 min)",
              "Comptez <b>50 min porte-à-porte</b> depuis l'aéroport de Genève"
            ],
            trainBtn: "Réserver un train",
            bateauBtn: "Horaires bateau"
          },
          bus: {
            title: "100% bus",
            infos: [
              "TPG ligne 25 jusqu'à Genève Rive",
              "Bus transfrontalier 271 vers Yvoire (Alpbus)",
              "Durée totale <b>~1 h 30</b> selon trafic"
            ],
            busBtn: "Voir horaires bus 271"
          },
          avion: {
            title: "Depuis l'aéroport",
            infos: [
              "Genève GVA : <b>50 min</b> (voiture/taxi)",
              "Train + bateau : <b>~50 min</b> via Nyon",
              "Lyon St-Exupéry : <b>~2 h</b> (A40 sortie 13)"
            ],
            geneveBtn: "Aéroport Genève",
            lyonBtn: "De Lyon Saint-Exupéry à Yvoire"
          },
          lac: {
            title: "Par le lac",
            infos: [
              "Bateau Nyon-Yvoire : toute l’année (ligne CGN N3). Attention : non disponible les week-ends hors saison.",
              "Croisières Genève → Yvoire en été",
              "Port de plaisance (400m) : amarrage visiteurs, pas de carburant"
            ],
            bateauBtn: "Voir horaires bateaux"
          }
        },
        distances: {
          title: "Temps aux principales villes",
          list: [
            { ville: "Genève", distance: "45 km", temps: "45 min", type: "Internationale", flag: "CH" },
            { ville: "Lausanne", distance: "75 km", temps: "1h15", type: "Suisse", flag: "CH" },
            { ville: "Annecy", distance: "75 km", temps: "1h", type: "Touristique", flag: "FR" },
            { ville: "Lyon", distance: "150 km", temps: "2h", type: "Métropole", flag: "FR" },
            { ville: "Chamonix", distance: "90 km", temps: "1h30", type: "Montagne", flag: "FR" },
            { ville: "Thonon-les-Bains", distance: "15 km", temps: "20 min", type: "Locale", flag: "FR" },
            { ville: "Évian-les-Bains", distance: "25 km", temps: "30 min", type: "Thermale", flag: "FR" }
          ],
          itineraireBtn: "Itinerary",
          distance: "Distance :",
          time: "Temps :"
        },
        infos: {
          title: "Informations pratiques",
          checkin: {
            title: "Check-in",
            desc: "À partir de 15h",
            flex: "Arrivée flexible possible"
          },
          checkout: {
            title: "Check-out",
            desc: "Avant 11h00",
            flex: "Départ tardif sur demande"
          },
          parking: {
            title: "Parking",
            desc: "Gratuit et privé",
            guarantee: "Place garantie"
          },
          assistance: {
            title: "Assistance",
            desc: "24h/24 - 7j/7",
            help: "Support voyage"
          },
          helpBlock: {
            title: "Besoin d'aide pour organiser votre voyage ?",
            desc: "Notre équipe peut vous aider à organiser votre transport et vous donner tous les conseils nécessaires pour un voyage serein.",
            contactBtn: "Nous contacter"
          }
        }
      },
      contactPage: {
        merci: {
          titre: "Merci, votre message est bien parti !",
          texte: "Nous vous répondons sous 24 h, par e-mail ou sur WhatsApp.",
          reservation: "Pour une réservation : nous vous confirmons les dates, puis un acompte de 30 % valide votre séjour.",
          whatsapp: "Besoin d'une réponse plus rapide ? Écrivez-nous sur",
          autre: "Envoyer un autre message"
        },
        hosts: {
          names: "Quentin & Taïna",
          role: "Vos hôtes, sur place à Yvoire",
          welcome: "Nous avons hâte de vous accueillir à Yvoire !"
        },
        header: {
          title: "Contact",
          subtitle: "Une question sur le gîte, vos dates ou la région ? Appelez-nous, écrivez-nous sur WhatsApp ou par e-mail : nous répondons vite."
        },
        info: {
          title: "Nos coordonnées",
          address: { title: "Adresse" },
          phone: {
            title: "Téléphone / WhatsApp",
            available: "Disponible de 9h à 19h"
          },
          email: {
            title: "Email",
            response: "Réponse sous 24h"
          },
          whatsapp: {
            title: "Téléphone / WhatsApp",
            response: "Réponse rapide"
          },
          social: { title: "Suivez-nous" },
          whatsappAction: "Écrire sur WhatsApp",
          directions: "Itinéraire"
        },
        form: {
          title: "Envoyez-nous un message",
          subtitle: "Pour une demande de réservation, indiquez vos dates : nous vérifions et vous répondons sous 24 h.",
          stay: "Votre séjour",
          sending: "Envoi en cours…",
          name: "Nom complet *",
          namePlaceholder: "Votre nom",
          email: "Email *",
          emailPlaceholder: "votre@email.com",
          phone: "Téléphone / WhatsApp",
          phonePlaceholder: "+33 6 12 34 56 78",
          arrival: "Arrivée",
          departure: "Départ",
          message: "Message (facultatif)",
          messagePlaceholder: "Parlez-nous de votre projet de séjour, vos questions, besoins spécifiques...",
          send: "Envoyer le message",
          success: "Message envoyé ! Nous vous répondrons dans les plus brefs délais.",
          checkCalendar: "Consulter le calendrier",
          errorSend: "L'envoi n'a pas abouti. Vos informations sont conservées : réessayez, ou écrivez-nous sur WhatsApp au +33 6 64 49 84 23.",
          datesAvailable: "Ces dates semblent disponibles !",
          datesUnavailable: "Ces dates ne sont malheureusement plus disponibles."
        }
      },
      reservationPage: {
  header: {
    title: "Réservation",
    subtitle: "Choisissez vos dates, nous confirmons sous 24 h"
  },
  form: {
    title: "Vérifier les disponibilités",
    subtitle: "Sélectionnez vos dates pour envoyer une demande de réservation (minimum 2 nuits). Les dates barrées sont déjà réservées.",
    arrival: "Date d'arrivée",
    departure: "Date de départ",
    guests: "Nombre de personnes",
    guest1: "1 personne",
    guest2: "2 personnes",
    guest3: "3 personnes",
    guest4: "4 personnes",
    checking: "Vérification...",
    check: "Vérifier la disponibilité",
    send: "Envoyer une demande de réservation",
    noteTitle: "Note :",
    note: "Demande traitée sous 24h. Vous pouvez également passer par notre partenaire Airbnb.",
    missingDates: "Veuillez sélectionner les dates d'arrivée et de départ",
    success: "Dates disponibles ! Vous pouvez procéder à la réservation via notre partenaire.",
    unavailable: "Ces dates ne sont malheureusement plus disponibles.",
    errorCheck: "Le calendrier des disponibilités n'a pas pu être chargé.",
    errorAlternative: "Vous pouvez quand même choisir vos dates et envoyer la demande, nous vérifierons. Ou écrivez-nous :",
    notFirm: "Ce n'est pas encore une réservation ferme : nous vous confirmons les dates sous 24 h.",
    goodToKnow: "Bon à savoir",
    allConditions: "Voir toutes les conditions"
  },
  priceDetails: {
    title: "Détail du tarif estimé",
    night: "nuit",
    nights: "nuits",
    cleaning: "Frais de ménage",
    tax: "Taxes de séjour",
    total: "Total estimé"
  },
  direct: {
    title: "Vous préférez Airbnb ?",
    text: "La Falescale est aussi réservable sur Airbnb, avec paiement en ligne.",
    airbnb: "Réserver sur Airbnb"
  },
  capacity: {
    title: "Capacité du gîte",
    persons: "2 à 4 personnes",
    max: "Maximum",
    nights: "2 nuits",
    min: "Minimum"
  },
  tarifsTitle: "Nos tarifs",
  tarifsSubtitle: "Prix par nuit, pour 2 à 4 personnes maximum",
  tarifs: [
    { saison: "Basse saison (Octobre-Avril)", prix: PRIX_NUIT.basse },
    { saison: "Moyenne saison (Mai-Juin, Septembre)", prix: PRIX_NUIT.moyenne },
    { saison: "Haute saison (Juillet-Août)", prix: PRIX_NUIT.haute }
  ],
  night: "/ nuit",
  prixNuit: "{{prix}} €",
  tax: "* Taxe de séjour non incluse (2€/personne/nuit)",
  cleaningFee: "+ 30€ de frais de ménage par séjour",
  conditionsTitle: "Conditions de séjour",
  conditions: [
    { icon: "Clock", title: "Arrivée", detail: "À partir de 15h" },
    { icon: "Clock", title: "Départ", detail: "Avant 11h00" },
    { icon: "CheckCircle", title: "Linge fourni", detail: "Draps et serviettes inclus" },
    { icon: "AlertCircle", title: "Animaux", detail: "Admis sur demande (supplément)" }
  ],
  cancellationTitle: "Politique d'annulation et réservation",
  cancellation: [
    "Un acompte de 30% est demandé à la réservation",
    "Annulation gratuite jusqu'à 30 jours avant l'arrivée",
    "50% de remboursement entre 30 et 15 jours avant l'arrivée",
    "Aucun remboursement moins de 15 jours avant l'arrivée",
    "En cas de circonstances exceptionnelles, nous étudierons chaque demande individuellement"
  ]
},
livret: {
  meta: {
    title: "Livret d'Accueil - La Falescale",
    desc: "Votre livret d'accueil digital pour votre séjour au gîte La Falescale."
  },
  welcome: {
    title: "Bienvenue à La Falescale !",
    text: "Nous sommes ravis de vous accueillir. Voici votre livret digital pour faciliter votre séjour."
  },
  localisation: {
    title: "Localisation",
    desc: "Retrouvez facilement notre position.",
    popup: {
      title: "La Falescale",
      home: "Le gîte",
      desc: "Idéalement situé\nà Yvoire",
      seeGite: "Découvrir le gîte",
      phone: "+33 6 64 49 84 23"
    },
    openGmaps: "Ouvrir dans Google Maps"
  },
  arrivee: {
    title: "Arrivée & Stationnement",
    generalTitle: "Arrivée",
    generalDesc: "Bienvenue au gîte La Falescale.",
    parkingTitle: "Stationnement",
    parkingDesc: "Dans la cour au fond à gauche sous le cerisier.",
    guideTitle: "Vers l'entrée du gîte",
    guideDesc: "Depuis la cour, laissez-vous guider vers l'entrée.",
    keyTitle: "Boîte à clés",
    keyDesc: "Elle se trouve juste au niveau de la porte d'entrée du gîte.",
    keyCodeLabel: "Code d'ouverture :",
    codeSurDemande: "communiqué par message avant votre arrivée"
  },
  wifi: {
    title: "Réseau Wi-Fi",
    ssidLabel: "Nom du réseau (SSID) :",
    passwordLabel: "Mot de passe :",
    copyTitle: "Copier le mot de passe",
    surDemande: "communiqué par message avant votre arrivée"
  },
  securite: {
    title: "Sécurité",
    electriciteTitle: "Tableau électrique",
    electriciteDesc: "Le tableau électrique se trouve dans l'armoire du couloir.",
    incendieTitle: "Incendie",
    incendieDesc: "L'extincteur se trouve également dans l'armoire du couloir.",
    trousseSecoursTitle: "Premiers secours",
    trousseSecoursDesc: "La trousse de premiers secours se trouve également dans l'armoire du couloir."
  },
  commerces: {
    title: "Commerces de nécessité",
    boulangerieTitle: "Boulangerie la plus proche : Ô pain qui chante",
    boulangerieDesc: "Pain artisanal et pâtisseries maison\n54 Rue des Terroz, 74140 Yvoire"
  },
  horaires: {
    title: "Horaires :",
    days: [
      "Fermé",
      "07:00–19:00",
      "07:00–19:00",
      "07:00–19:00",
      "07:00–19:00",
      "07:00–19:00",
      "07:00–19:00"
    ],
    labels: ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"]
  },
  instructions: {
    title: "Instructions & Départ",
    departTitle: "Départ",
    depart1: "Le départ est prévu au plus tard pour <b>11h00</b>.",
    depart2: "<b>Draps, serviettes et tapis de bain :</b> Merci de les rassembler et de les mettre dans le panier à linge sale qui se trouve dans la chambre.",
    depart3: "Si vous avez utilisé le canapé-lit, veuillez ranger la couette et les oreillers dans le coffre prévu à cet effet.",
    depart4: "Veuillez vider le réfrigérateur.",
    depart5: "Vérifiez que toutes les lumières sont bien éteintes.",
    depart6: "Merci de bien fermer les fenêtres, de verrouiller la porte et de <b>remettre les clés dans la boîte à clés</b> en partant.",
    poubellesTitle: "Gestion des poubelles",
    poubellesText: "Des bacs de tri (verre, recyclables, ordures ménagères) sont situés à 100m du gîte, sur la route principale. Astuce : Vous pouvez prendre un raccourci en passant par le parking moto. Merci de déposer vos déchets dans les conteneurs adaptés avant votre départ.",
    poubellesBtn: "Itinéraire à pied"
  },
  equipements: {
    title: "Équipements",
    cafe: {
      title: "Machine à café",
      text: "Fonctionne avec des capsules Nespresso standard. L'eau se remplit par le réservoir arrière."
    },
    tv: {
      title: "Télévision connectée",
      text: "Télévision connectée sans TNT. Toutes les chaînes sont disponibles et centralisées dans l'application Molotov."
    },
    console: {
      title: "Console Rétro",
      text: "Envie de retomber en enfance ? Une console de jeux vidéo anciens est branchée directement sur la télévision pour vous amuser."
    }
  },
  contacts: {
    title: "Contacts & Urgences",
    questionTitle: "Une question pendant le séjour ?",
    questionText: "N'hésitez pas à nous contacter directement sur notre numéro (appel ou WhatsApp) :",
    urgencesTitle: "Numéros d'urgence",
    urgences112: "Urgences (Numéro européen)",
    urgences15: "SAMU",
    urgences18: "Pompiers"
  }
}
    }
  },
  en: {
    translation: {
      avis: {
        titre: "What our guests say",
        note: "5.0 out of 5 on Airbnb, 21 reviews",
        badge: "Guest favourite: among the top 1% of homes on Airbnb",
        lien: "Read all reviews on Airbnb",
        traduit: "Translated from French",
        liste: [
          { texte: "Two very pleasant nights in this spotless, cosy place that looks just like the photos. Everything is well thought out and well equipped; you quickly feel at home.", nom: "Nicolas", date: "October 2026" },
          { texte: "The apartment is charming, clean, new, cosy and true to the photos. The kitchen is very practical and well equipped; the bed is very comfortable.", nom: "Francoise", date: "October 2026" },
          { texte: "We had a superb stay; the place is well equipped and nicely furnished.", nom: "Lucile", date: "November 2026" },
          { texte: "Really great! A pleasant, clean and practical place. Our next visit to Yvoire will be in this same apartment, if it's available of course!", nom: "Virginia", date: "October 2026" }
        ]
      },
      faq: {
        titre: "Frequently asked questions",
        liste: [
          { q: "How does booking work?", r: "Pick your dates in the calendar and send your request. We confirm availability within 24 hours, then a 30% deposit secures the booking." },
          { q: "Is there a minimum stay?", r: "Yes, 2 nights minimum." },
          { q: "Can I cancel?", r: "Cancellation is free up to 30 days before arrival. Between 30 and 15 days, 50% is refunded; less than 15 days before, nothing is refunded. In exceptional circumstances, we look at each request." },
          { q: "What time can I arrive and leave?", r: "Check-in from 3 pm, check-out before 11 am. We send you the arrival instructions before your stay." },
          { q: "Are there fees on top of the nightly rate?", r: "A €30 cleaning fee per stay, and the tourist tax of €2 per person per night." },
          { q: "Are linens provided?", r: "Yes, sheets and towels are included." },
          { q: "Can I bring a pet?", r: "Yes, on request and for an extra fee. Message us before booking." },
          { q: "Where can I park?", r: "A free private parking space is waiting for you at the apartment. Yvoire village is pedestrian." }
        ]
      },
      barreReservation: {
        aPartirDe: "From",
        prix: "€{{prix}} per night",
        bouton: "See dates"
      },
      carte: {
        cliquerPourZoomer: "Click the map to zoom, or use Ctrl + scroll",
        deuxDoigts: "Use two fingers to move the map"
      },
      // Header/Footer navigation
      accueil: 'Home',
      gite: 'The Guest apartment',
      activites: 'Activities',
      ski: 'Ski & Winter',
      acces: 'Access',
      reserver: 'Book now',
      contact: 'Contact',

      activitesPage: {
        header: {
          title: "Activities",
          subtitle: "On site, in the village and around Lake Geneva"
        },
        onSite: {
          title: "On-site activities",
          subtitle: "Relaxation and leisure in Yvoire directly from your guest apartment",
          categories: ["All", "Sport", "Relaxation", "Family"],
          optionnel: "Optional",
          compris: "Included",
          surDemande: "On request",
          allTrails: "See hiking trails on AllTrails",
          komoot: "See cycling routes on Komoot",
          bikePoetic: "Stroll between lake and mountain with 2 adult bikes included",
          bikeCaution: "* 50€ deposit/bike",
          list: [
            { icon: "baignade", title: "Swimming", description: "Dive into the crystal-clear waters of Lake Geneva, just steps from the guest apartment.", disponibilite: true, category: "Relaxation" },
            { icon: "snorkeling", title: "Snorkeling", description: "Discover the underwater secrets of Lake Geneva with Decathlon mask available", disponibilite: true, category: "Sport" },
            { icon: "velo", title: "Bikes", description: "Ride between lake and mountains. Two adult bikes available.", disponibilite: true, category: "Sport" },
            { icon: "randonnee", title: "Hiking", description: "Escape between nature and heritage. Trails accessible from the guest apartment.", disponibilite: true, category: "Sport" },
            { icon: "tennis", title: "Tennis", description: "Tennis court 15 min walk away, rackets available.", disponibilite: true, category: "Sport" },
            { icon: "badminton", title: "Badminton", description: "Net and rackets available for sporty exchanges.", disponibilite: true, category: "Sport" },
            { icon: "jeux", title: "Board games", description: "Selection of games for young and old.", disponibilite: true, category: "Family" },
            { icon: "barbecue", title: "Barbecue", description: "Barbecue available for your grilling evenings.", disponibilite: true, category: "Family" },
            { icon: "kayak", title: "Kayak", description: "Explore Lake Geneva at your own pace. Kayaks available on request.", option: true, category: "Sport" },
            { icon: "paddle", title: "Paddle", description: "Stand-up paddle to discover the lake in complete tranquility.", option: true, category: "Sport" }
          ]
        },
        poiSection: {
          title: "Nearby points of interest",
          subtitle: "Explore the treasures of Yvoire and its surroundings",
          filters: [
            { id: "all", label: "Show all", icon: "" },
            { id: "restaurant", label: "Restaurants", icon: "" },
            { id: "detente", label: "Relaxation", icon: "" },
            { id: "culture", label: "Culture", icon: "" },
            { id: "nature", label: "Nature", icon: "" },
            { id: "activite", label: "Activities", icon: "" }
          ],
          map: { centerHome: "Recenter on the guest apartment" },
          popup: {
            yourGiteTitle: "Your Guest apartment – La Falescale",
            yourGiteHome: "This is your place!",
            yourGiteDesc: "Charming guest apartment at the gates of Yvoire for 2 to 4 guests.\nBucolic setting & direct access to the lake.",
            seeGitePage: "See the guest apartment page",
            call: "+33 6 64 49 84 23"
          },
          voirPlus: "See {{n}} more places",
          voirMoins: "Show less",
          gmapsItineraire: "Google Maps Itinerary",
          website: "Website"
        },
        poiList: [
          { id: 1, nom: "Yvoire Castle", type: "culture", distance: "450m", description: "14th-century medieval castle.", rating: 4.6 },
          { id: 2, nom: "Garden of Five Senses", type: "nature", distance: "400m", description: "An amazing sensory walk to discover the plant world.", rating: 4.3 },
          { id: 3, nom: "Pizzeria La Dîme", type: "restaurant", distance: "250m", description: "Wood-fired pizzas.", rating: 4.4, website: "https://www.la-dime-yvoire.fr", phone: "+33 04 50 72 89 87" },
          { id: 4, nom: "Garritte Beach", type: "detente", distance: "100m", description: "Pleasant lawn and pebble beach.", rating: 4.0 },
          { id: 5, nom: "Marina", type: "activite", distance: "500m", description: "Boat rental and excursions to/from Geneva, Lausanne, and Nyon.", rating: 4.8 },
          { id: 6, nom: "Rovorée Estate", type: "nature", distance: "1.2km", description: "A 24-hectare estate between lake, forest and culture, accessible on foot or by bike", rating: 4.6 },
          { id: 7, nom: "Le Vieux Logis Restaurant", type: "restaurant", distance: "250m", description: "Quality traditional and local cuisine.", rating: 4.1, website: "https://restaurantlevieuxlogis.fr", phone: "+33 4 50 72 80 24" },
          { id: 8, nom: "St-Pancrace Church", type: "culture", distance: "300m", description: "Emblematic medieval church in Yvoire, with a sparkling steeple.", rating: 4.5 },
          { id: 9, nom: "Port Restaurant", type: "restaurant", distance: "400m", description: "Lake view, local cuisine and authentic flavors.", rating: 4.4, website: "https://restaurantduport-yvoire.fr", phone: "+33 4 50 72 80 17" },
          { id: 10, nom: "Rovorée Estate Beach", type: "detente", distance: "1.7km", description: "Discreet, natural beach 30 min walk away.", rating: 4.8 },
          { id: 11, nom: "Duck Beach", type: "detente", distance: "600m", description: "Secret beach, hard to reach on foot but magical from the lake. Ask for tips on access.", rating: 4.3 },
          { id: 12, nom: "Excenevex Beach", type: "detente", distance: "4.4km", description: "The only fine sandy beach on Lake Geneva and a summer vibe.", rating: 4.4 },
          { id: 13, nom: "Bouchets Wooded Area", type: "nature", distance: "20m", description: "Wooded area with lawn and tables, perfect for picnics and relaxing.", rating: 5 },
          { id: 14, nom: "Le Bateau Ivre", type: "restaurant", distance: "300m", description: "Warm bistro, market cuisine and local produce in the heart of the village.", rating: 4.6, website: "https://www.restaurant-lebateauivre.com/", phone: "+33 4 50 72 81 84" },
          { id: 15, nom: "La Traboule", type: "restaurant", distance: "260m", description: "Medieval setting, refined cuisine and charming terrace in the heart of Yvoire.", rating: 4.6, website: "https://la-traboule.fr/", phone: "+33 4 50 72 83 73" },
          { id: 22, nom: "Les Jardins du Léman", type: "restaurant", distance: "300m", description: "Fine dining in the heart of the village, large terrace with views of the castle and Lake Geneva.", website: "https://lesjardinsduleman.com/", phone: "+33 4 50 72 80 32" },
          { id: 16, nom: "Multi-sports area", type: "activite", distance: "1.2km", description: "Multi-sports field (football, basketball, tennis, table tennis, skateboarding), children's games", rating: 4.6 },
          { id: 17, nom: "Bois de Feycler", type: "nature", distance: "1.0km", description: "A wood accessible with hiking and mountain bike trails for all levels", rating: 5 },
          { id: 18, nom: "Nyon Roman Museum", type: "culture", distance: "20 min (boat)", description: "Archaeological museum presenting the remains of the Roman city of Noviodunum.", rating: 4.5, website: "https://www.mrn.ch" },
          { id: 19, nom: "Prangins Museum", type: "culture", distance: "30 min (boat + bus)", description: "Swiss National Museum, the largest 18th-century castle open to the public in Switzerland.", rating: 4.6, website: "https://www.chateaudeprangins.ch" },
          { id: 20, nom: "Evian Thermal Baths", type: "detente", distance: "25 km", description: "Wellness area, spa and thermal treatments facing Lake Geneva.", rating: 4.5, website: "https://www.lesthermesevian.com/" },
          { id: 21, nom: "Villa Cécile Spa", type: "detente", distance: "300m", description: "4-star hotel with spa, hammam, jacuzzi and wellness treatments in Yvoire.", rating: 4.6, website: "https://www.villacecile.com/" }
        ],
        excursionsSection: {
          title: "Recommended excursions",
          subtitle: "Discover the region from Yvoire",
          list: [
            {
              titre: "Geneva",
              distance: "45 min by car",
              image: "https://images.pexels.com/photos/11277773/pexels-photo-11277773.jpeg?auto=compress&cs=tinysrgb&w=600",
              description: "Cosmopolitan city, water jet."
            },
            {
              titre: "Annecy",
              distance: "1 h by car",
              image: "https://images.pexels.com/photos/12780893/pexels-photo-12780893.jpeg?auto=compress&cs=tinysrgb&w=600",
              description: "Venice of the Alps, crystal-clear lake."
            },
            {
              titre: "Chamonix",
              distance: "1 h 30 by car",
              image: "https://images.pexels.com/photos/12358219/pexels-photo-12358219.jpeg?auto=compress&cs=tinysrgb&w=600",
              description: "Mont-Blanc and hiking."
            }
          ]
        }

      },

      // Ski Page
      skiPage: {
        header: {
          title: "Your Winter Base Camp",
          subtitle: "A different resort every day, depending on the snow"
        },
        concept: {
          title: "Yvoire: The strategic choice",
          p1: "Why lock yourself into a single resort when you can have them all within reach? By staying at La Falescale, you choose freedom.",
          p2: "Depending on snow conditions, weather, or your skill level, opt for the family-friendly slopes of Vallée Verte just 30 minutes away, or tackle the massive domains of Portes du Soleil and Grand Massif."
        },
        resorts: {
          title: "Nearby Ski Resorts",
          subtitle: "Real driving times from the guest apartment",
          mapCenter: "Recenter on Yvoire",
          valleeVerte: "Vallée Verte",
          portesDuSoleil: "Portes du Soleil",
          grandMassif: "Grand Massif",
          pisteMap: "Piste Map",
          skipass: "Skipass prices",
          itinerary: "Directions",
          list: [
            { id: 1, name: "Les Habères", domain: "Vallée Verte", time: "35 min", desc: "The perfect family resort, ideal for beginners and children.", lat: 46.242, lng: 6.452, mapUrl: "https://www.skiresort.info/ski-resort/hirmentaz-les-haberes-bellevaux-habere-poche/trail-map/", skipassUrl: "https://leshaberes.com/hiver-j-achete-mon-forfait", skiresortUrl: "https://www.skiresort.info/ski-resort/hirmentaz-les-haberes-bellevaux-habere-poche/" },
            { id: 2, name: "Hirmentaz", domain: "Vallée Verte", time: "40 min", desc: "Friendly domain linked to Les Habères, perfect for a quiet day.", lat: 46.255, lng: 6.488, mapUrl: "https://www.skiresort.info/ski-resort/hirmentaz-les-haberes-bellevaux-habere-poche/trail-map/", skipassUrl: "https://hirmentaz-bellevaux.com/tarifs_forfaits.cgi?type=alpin", skiresortUrl: "https://www.skiresort.info/ski-resort/hirmentaz-les-haberes-bellevaux-habere-poche/" },
            { id: 3, name: "Sommand / Praz de Lys", domain: "Massif du Giffre", time: "1h 00", desc: "Superb sunny plateau, ideal for alpine and cross-country skiing.", lat: 46.166, lng: 6.550, mapUrl: "https://www.skiresort.info/ski-resort/praz-de-lys-sommand-taninges-mieussy/trail-map/", skipassUrl: "https://espacedeslys.com/fr/", skiresortUrl: "https://www.skiresort.info/ski-resort/praz-de-lys-sommand-taninges-mieussy/" },
            { id: 4, name: "Les Gets", domain: "Portes du Soleil", time: "55 min", desc: "Authentic charm and direct access to one of the largest domains in the world.", lat: 46.158, lng: 6.670, mapUrl: "https://www.skiresort.info/ski-resort/les-portes-du-soleil-morzine-avoriaz-les-gets-chatel-morgins-champery/trail-map/", skipassUrl: "https://www.morzine-avoriaz.com/decouvrir/hiver/ski-alpin/forfaits/domaine-morzine-les-gets/", skiresortUrl: "https://www.skiresort.info/ski-resort/les-portes-du-soleil-morzine-avoriaz-les-gets-chatel-morgins-champery/" },
            { id: 5, name: "Morzine", domain: "Portes du Soleil", time: "55 min", desc: "The buzz of a major resort and slopes for all levels.", lat: 46.179, lng: 6.709, mapUrl: "https://www.skiresort.info/ski-resort/les-portes-du-soleil-morzine-avoriaz-les-gets-chatel-morgins-champery/trail-map/", skipassUrl: "https://www.morzine-avoriaz.com/decouvrir/hiver/ski-alpin/forfaits/domaine-morzine-les-gets/", skiresortUrl: "https://www.skiresort.info/ski-resort/les-portes-du-soleil-morzine-avoriaz-les-gets-chatel-morgins-champery/" },
            { id: 6, name: "Samoëns", domain: "Grand Massif", time: "1h 10", desc: "Quick access to the Grand Massif via the Grand Massif Express.", lat: 46.083, lng: 6.728, mapUrl: "https://www.skiresort.info/ski-resort/le-grand-massif-flaine-les-carroz-morillon-samoens-sixt/trail-map/", skipassUrl: "https://www.samoens.com/forfaits-de-ski/", skiresortUrl: "https://www.skiresort.info/ski-resort/le-grand-massif-flaine-les-carroz-morillon-samoens-sixt/" }
          ]
        },
        logistics: {
          title: "Logistics & Comfort",
          subtitle: "Everything designed for skiers",
          items: [
            { icon: "Snowflake", title: "Equipment Storage", desc: "Secure space to store your skis and snowboards after your day." },
            { icon: "Coffee", title: "Early Breakfast", desc: "Fully equipped kitchen to prepare a good breakfast before being the first on the slopes." },
            { icon: "Car", title: "Easy Parking", desc: "Private parking space right in front of the guest apartment for easy loading/unloading." }
          ]
        },
        apresSki: {
          title: "Relaxing Après-Ski",
          p1: "Escape the hustle and traffic jams of the resorts at the end of the day. Find absolute peace in the medieval village of Yvoire.",
          p2: "Enjoy a soothing view of Lake Geneva in winter colors, relax in a warm setting, and end the day with a good raclette or Savoyard fondue in the comfort of the guest apartment."
        },
        cta: {
          title: "Ready to hit the slopes?",
          desc: "Book your base camp in Yvoire and enjoy the best of the Alps with total freedom.",
          reserver: "Book now",
          contact: "Contact us"
        }
      },

      // Footer
      footer: {
        desc: "Charming guest apartment in Yvoire for 2 to 4 guests,\n100m from Lake Geneva beach.\nA peaceful haven in Yvoire by Lake Geneva.",
        navigation: "Navigation",
        nav: {
          accueil: "Home",
          gite: "The Guest apartment",
          activites: "Activities",
          ski: "Ski & Winter",
          acces: "Access",
          reservation: "Booking",
          contact: "Contact"
        },
        contact: "Contact",
        address: {
          line1: "Yvoire, Haute-Savoie",
          line2: "100m from the beach"
        },
        phone: "+33 6 64 49 84 23",
        email: "contact@lafalescale.fr",
        rights: "All rights reserved.",
        mentions: "Legal notice",
        confidentialite: "Privacy"
      },

      // Home page
      home: {
        hero: {
          title: "La Falescale",
          subtitle: "A haven of peace in Yvoire by Lake Geneva",
          desc: "Charming guest apartment in Yvoire for 2 to 4 guests, 100m from the beach",
          button: "Check availability",
          priceFrom: "From €{{prix}} per night",
          guests: "for 2 to 4 guests",
          alt: "Lake Geneva seen from the beach, 100 m from La Falescale"
        },
        hosts: {
          title: "Quentin & Taïna, your hosts",
          text: "We live in the house and welcome you ourselves. A question before or during your stay? Message or call us on WhatsApp: we reply quickly.",
          button: "Contact us",
          alt: "Quentin and Taïna, your hosts at La Falescale"
        },
        features: [
          { icon: "MapPin", text: "100m from the beach" },
          { icon: "Castle", text: "At the gates of Yvoire" },
          { icon: "Sparkles", text: "Romantic & peaceful spot" },
          { icon: "Gamepad2", text: "Family games & activities" },
          { icon: "Wifi", text: "Free Wi-Fi" },
          { icon: "Car", text: "Private parking" }
        ],
        gallery: {
          title: "Discover our guest apartment",
          subtitle: "An authentic and warm setting in Yvoire for your lakeside holiday",
          button: "See all photos",
          altSalon: "The living room, white sofa with touches of red",
          altChambre: "The bedroom with a double bed",
          altJardin: "A table set in the garden"
        },
        activities: {
          title: "Our activities",
          subtitle: "Relaxation and adventure at the gates of the medieval village of Yvoire",
          items: [
            { title: "Swimming", status: "compris", icone: "baignade" },
            { title: "Bikes", status: "compris", icone: "velo" },
            { title: "Board games", status: "compris", icone: "jeux" },
            { title: "Kayak", status: "optionnel", icone: "kayak" }
          ],
          button: "See all activities"
        },
      },
      //Le Gite
      leGite: {
        header: {
          title: "The Guest apartment",
          desc: "A warm 50 m² apartment, 100 m from the lake"
        },
        ambiance: {
          title: "An authentic atmosphere",
          p1: "Welcome to <span class='font-latienne text-2xl px-1 text-savoyard'>La Falescale</span>, a place where local history and the gentle lakeside lifestyle meet. Its name is a nod to the steep cliff that will guide you, through the Parc des Bouchets, to the Guaritte beach located just 100 meters below.",
          p2: "Our guest apartment is ideally located at the gates of Yvoire. Staying just outside the ramparts guarantees you precious tranquility, while offering immediate access to this exceptional medieval town, classified among the Most Beautiful Villages of France. The place is steeped in history: while the shores of the lake bear the discreet traces of occupation since Roman times, it was truly in the Middle Ages that the village forged its identity. In 1306, Count Amadeus V of Savoy decided to transform this small fishing village into a powerful military fortress to control navigation on Lake Geneva. Today, strolling through the town means going back more than seven centuries in history.",
          p3: "It is a stone's throw from this remarkable heritage that the Gervais family, from one of the region's first families, had the house built in the 1960s. Its typical architecture was designed to stand the test of time. Its characteristic roof, with its half-slopes designed to withstand the lake winds, and its charming red details dressing the framework and shutters, give it a strong and warm identity and are a direct tribute to the colors of the Haute-Savoie flag.",
          p4: "Outside, the legacy of the former masters of the house lives on. Lovers of botany, they left behind a romantic garden, a true haven of peace where multiple varieties of flowers bloom. On sunny days, you will discover dazzling rose bushes that fill the air with their sweet scent.",
          p5: "Inside the apartment, we wanted to preserve the soul of the house while reinventing it. The red and white tones, recalling the exterior architecture, blend harmoniously. To awaken the space, we have breathed in a touch of modernity inspired by the Dopamine decor trend. This joyful bias is accompanied by a few creations by Taïna Griscom, your host. Her collages, drawings and comic strips adorn the walls, bringing a personal, gentle and poetic touch to the different rooms.",
          p6: "Whether to dive into the history of the medieval town, enjoy a refreshing summer swim, or savor a shady picnic in the lush park located just across the street, the possibilities for escape are endless. You can just as easily recharge your batteries on beautiful walks or bike rides through the woods and lush nature surrounding the village, quickly reach the ski slopes in winter, or even go paragliding to admire the region from the nearby peaks. Your stopover begins here.",
          readMore: "Read more",
          readLess: "Read less"
        },
        plan: {
          title: "Guest apartment plan",
          desc: "50m² apartment for 2 to 4 people, all on the ground floor (garden level)",
          groundfloor: "Indoor spaces",
          floor: "Outdoor space",
          list1: [
            "20m² living room with flat screen TV",
            "Fully equipped kitchen with washing machine",
            "Bathroom with toilet",
            "Bedroom with double bed (or 2 single beds configuration)"
          ],
          list2: [
            "Direct access to the garden",
            "Outdoor table"
          ]
        },
        interieurs: {
          title: "Indoor amenities",
          desc: "All modern comfort in an authentic setting",
          items: [
            {
              icon: "Bed",
              title: "Bedroom",
              description: "Double bed or 2 single beds"
            },
            {
              icon: "Sofa",
              title: "Living room",
              description: "2-seater sofa bed with mattress"
            },
            {
              icon: "Tv",
              title: "Entertainment",
              description: "Flat-screen TV, Retro console, books"
            },
            {
              icon: "Wifi",
              title: "Connection",
              description: "Free high-speed Wi-Fi"
            },
            {
              icon: "Utensils",
              title: "Fitted kitchen",
              description: "Oven, microwave, fridge"
            },
            {
              icon: "WashingMachine",
              title: "Laundry",
              description: "Washing machine and dryer available"
            },
            {
              icon: "Coffee",
              title: "Breakfast",
              description: "Coffee machine, toaster, kettle"
            }
          ]
        },
        exterieurs: {
          title: "Outdoor spaces",
          desc: "Enjoy nature and the exceptional view of the lake",
          items: [
            {
              icon: "Waves",
              title: "Lake access",
              description: "Beach 100m away"
            },
            {
              icon: "Car",
              title: "Parking",
              description: "Private parking space with electric outlet"
            },
            {
              icon: "Sun",
              title: "Outdoor table",
              description: "Furnished outdoor space"
            },
            {
              icon: "Flower2",
              title: "Flower garden",
              description: "Private green area, barbecue"
            }
          ]
        },
        galerie: {
          title: "Photo gallery",
          desc: "Discover every space of our charming guest apartment",
          photos: [
            { src: "sejour.jpg", alt: "Salon principal" },
            { src: "chambre.jpg", alt: "Cuisine equipped" },
            { src: "Photo_maison.jpg", alt: "Main bedroom" },
            { src: "sejour.jpg", alt: "Bathroom" },
            { src: "chambre.jpg", alt: "Lake view terrace" },
            { src: "Photo_maison.jpg", alt: "Outdoor space" }
          ]
        },
        cta: {
          title: "Ready for your stay?",
          desc: "Book your getaway in our charming guest apartment now and create unforgettable memories by Lake Geneva",
          reserver: "Book now",
          contact: "Contact us"
        }
      },
      //Accès
      accesPage: {
        header: {
          title: "How to reach us",
          subtitle: "By car, train, bus or boat"
        },
        localisation: {
          title: "Our location",
          desc: "Yvoire, Haute-Savoie, France – On the shore of Lake Geneva",
          popup: {
            title: "Your Guest apartment – La Falescale",
            home: "This is your place!",
            desc: "Warm guest apartment for 2 to 4 guests.\nPanoramic terrace & direct access to the lake.",
            seeGite: "See the guest apartment page",
            phone: "+33 6 64 49 84 23"
          },
          openGmaps: "Open in Google Maps"
        },
        transport: {
          title: "How to easily reach Yvoire?",
          voiture: {
            title: "By car",
            infos: [
              "Geneva city center: <b>30-40 min</b> (25 km via D1005)",
              "Geneva airport: <b>50 min</b>",
              "Annecy: <b>50-55 min</b> (via A410/D1005)",
              "Lyon: <b>2 h</b> (A40 exit 13 Bellegarde)",
              "Pedestrian village, <b>free private parking (1 space)</b>"
            ],
            itineraire: "Get my route"
          },
          train: {
            title: "Train + boat",
            infos: [
              "Geneva-Cornavin train → Nyon (IR15/95/RE33, every 10-15 min)",
              "Boat Nyon → Yvoire (CGN line N3, crossing 20 min)",
              "Plan <b>50 min door-to-door</b> from Geneva airport"
            ],
            trainBtn: "Book a train",
            bateauBtn: "Boat timetables"
          },
          bus: {
            title: "100% bus",
            infos: [
              "TPG line 25 to Geneva Rive",
              "Cross-border bus 271 to Yvoire (Alpbus)",
              "Total trip <b>~50 min</b> from airport"
            ],
            busBtn: "See bus 271 schedule"
          },
          avion: {
            title: "From the airport",
            infos: [
              "Geneva GVA: <b>50 min</b> (car/taxi)",
              "Train + boat: <b>~50 min</b> via Nyon",
              "Lyon St-Exupéry: <b>~2 h</b> (A40 exit 13)"
            ],
            geneveBtn: "Geneva Airport",
            lyonBtn: "From Lyon Saint-Exupéry to Yvoire"
          },
          lac: {
            title: "By lake",
            infos: [
              "Boat Nyon–Yvoire: all year round (CGN line N3). Note: not available on weekends off-season.",
              "Geneva → Yvoire cruises in summer",
              "Marina (400m): visitor mooring, no fuel"
            ],
            bateauBtn: "See boat timetables"
          }
        },
        distances: {
          title: "Travel time to main cities",
          list: [
            { ville: "Geneva", distance: "45 km", temps: "45 min", type: "International", flag: "CH" },
            { ville: "Lausanne", distance: "75 km", temps: "1h15", type: "Swiss", flag: "CH" },
            { ville: "Annecy", distance: "75 km", temps: "1h", type: "Tourist", flag: "FR" },
            { ville: "Lyon", distance: "150 km", temps: "2h", type: "Metropolis", flag: "FR" },
            { ville: "Chamonix", distance: "90 km", temps: "1h30", type: "Mountain", flag: "FR" },
            { ville: "Thonon-les-Bains", distance: "15 km", temps: "20 min", type: "Local", flag: "FR" },
            { ville: "Évian-les-Bains", distance: "25 km", temps: "30 min", type: "Spa town", flag: "FR" }
          ],
          itineraireBtn: "Itinerary",
          distance: "Distance:",
          time: "Time:"
        },
        infos: {
          title: "Practical information",
          checkin: {
            title: "Check-in",
            desc: "From 3 pm",
            flex: "Flexible arrival possible"
          },
          checkout: {
            title: "Check-out",
            desc: "Before 11:00 am",
            flex: "Late departure on request"
          },
          parking: {
            title: "Parking",
            desc: "Free and private",
            guarantee: "Space guaranteed"
          },
          assistance: {
            title: "Assistance",
            desc: "24/7",
            help: "Travel support"
          },
          helpBlock: {
            title: "Need help planning your trip?",
            desc: "Our team can help you organize your transport and provide all the advice you need for a worry-free journey.",
            contactBtn: "Contact us"
          }
        }
      },
      contactPage: {
        merci: {
          titre: "Thank you, your message is on its way!",
          texte: "We will reply within 24 hours, by email or on WhatsApp.",
          reservation: "For a booking: we confirm your dates, then a 30% deposit secures your stay.",
          whatsapp: "Need a faster answer? Message us on",
          autre: "Send another message"
        },
        hosts: {
          names: "Quentin & Taïna",
          role: "Your hosts, living on site in Yvoire",
          welcome: "We look forward to welcoming you to Yvoire!"
        },
        header: {
          title: "Contact",
          subtitle: "A question about the apartment, your dates or the area? Call us, message us on WhatsApp or by email: we reply quickly."
        },
        info: {
          title: "Contact details",
          address: { title: "Address" },
          phone: {
            title: "Phone / WhatsApp",
            available: "Available from 9am to 7pm"
          },
          email: {
            title: "Email",
            response: "Reply within 24h"
          },
          whatsapp: {
            title: "Phone / WhatsApp",
            response: "Quick reply"
          },
          social: { title: "Follow us" },
          whatsappAction: "Message on WhatsApp",
          directions: "Directions"
        },
        form: {
          title: "Send us a message",
          subtitle: "For a booking request, add your dates: we check them and reply within 24 hours.",
          stay: "Your stay",
          sending: "Sending…",
          name: "Full name *",
          namePlaceholder: "Your name",
          email: "Email *",
          emailPlaceholder: "your@email.com",
          phone: "Phone",
          phonePlaceholder: "+1 555 123 4567",
          arrival: "Arrival",
          departure: "Departure",
          message: "Message (optional)",
          messagePlaceholder: "Tell us about your project, your questions or special needs...",
          send: "Send message",
          success: "Message sent! We will reply as soon as possible.",
          checkCalendar: "View the calendar",
          errorSend: "Your message could not be sent. Your details are kept: try again, or message us on WhatsApp at +33 6 64 49 84 23.",
          datesAvailable: "These dates appear to be available!",
          datesUnavailable: "These dates are unfortunately no longer available."
        }
      },
      reservationPage: {
  header: {
    title: "Booking",
    subtitle: "Pick your dates, we confirm within 24 hours"
  },
  form: {
    title: "Check availability",
    subtitle: "Select your dates to send a booking request (minimum 2 nights). Crossed out dates are already booked.",
    arrival: "Arrival date",
    departure: "Departure date",
    guests: "Number of guests",
    guest1: "1 guest",
    guest2: "2 guests",
    guest3: "3 guests",
    guest4: "4 guests",
    checking: "Checking...",
    check: "Check availability",
    send: "Send a booking request",
    noteTitle: "Note:",
    note: "Request processed within 24h. You can also book via our partner Airbnb.",
    missingDates: "Please select arrival and departure dates",
    success: "Dates available! You can proceed to book via our partner.",
    unavailable: "These dates are unfortunately no longer available.",
    errorCheck: "The availability calendar could not be loaded.",
    errorAlternative: "You can still pick your dates and send the request, we will check them. Or message us:",
    notFirm: "This is not a firm booking yet: we confirm your dates within 24 hours.",
    goodToKnow: "Good to know",
    allConditions: "See all conditions"
  },
  priceDetails: {
    title: "Estimated price details",
    night: "night",
    nights: "nights",
    cleaning: "Cleaning fee",
    tax: "Tourist tax",
    total: "Estimated total"
  },
  direct: {
    title: "Prefer Airbnb?",
    text: "La Falescale can also be booked on Airbnb, with online payment.",
    airbnb: "Book on Airbnb"
  },
  capacity: {
    title: "Guest apartment capacity",
    persons: "2 to 4 guests",
    max: "Maximum",
    nights: "2 nights",
    min: "Minimum"
  },
  tarifsTitle: "Our rates",
  tarifsSubtitle: "Price per night, for 2 to 4 guests maximum",
  tarifs: [
    { saison: "Low season (October-April)", prix: PRIX_NUIT.basse },
    { saison: "Mid season (May-June, September)", prix: PRIX_NUIT.moyenne },
    { saison: "High season (July-August)", prix: PRIX_NUIT.haute }
  ],
  night: "/ night",
  prixNuit: "€{{prix}}",
  tax: "* Tourist tax not included (€2/guest/night)",
  cleaningFee: "+ €30 cleaning fee per stay",
  conditionsTitle: "Stay conditions",
  conditions: [
    { icon: "Clock", title: "Check-in", detail: "From 3 pm" },
    { icon: "Clock", title: "Check-out", detail: "Before 11:00 am" },
    { icon: "CheckCircle", title: "Linen included", detail: "Sheets and towels provided" },
    { icon: "AlertCircle", title: "Pets", detail: "Allowed on request (extra charge)" }
  ],
  cancellationTitle: "Booking and cancellation policy",
  cancellation: [
    "A 30% deposit is required upon reservation",
    "Free cancellation up to 30 days before arrival",
    "50% refund between 30 and 15 days before arrival",
    "No refund less than 15 days before arrival",
    "In case of exceptional circumstances, each request will be considered individually"
  ]
},
livret: {
  meta: {
    title: "Welcome Booklet - La Falescale",
    desc: "Your digital welcome booklet for your stay at the La Falescale guest apartment."
  },
  welcome: {
    title: "Welcome to La Falescale!",
    text: "We are delighted to welcome you. Here is your digital booklet to facilitate your stay."
  },
  localisation: {
    title: "Map & Location",
    desc: "Easily find our location.",
    popup: {
      title: "La Falescale",
      home: "Guest apartment",
      desc: "Ideally located\nin Yvoire",
      seeGite: "Discover the guest apartment",
      phone: "+33 6 64 49 84 23"
    },
    openGmaps: "Open in Google Maps"
  },
  arrivee: {
    title: "Arrival & Parking",
    generalTitle: "Arrival",
    generalDesc: "Welcome to La Falescale guest apartment.",
    parkingTitle: "Parking",
    parkingDesc: "In the courtyard, at the back on the left under the cherry tree.",
    guideTitle: "Towards the entrance",
    guideDesc: "From the courtyard, follow the path to the entrance.",
    keyTitle: "Key box",
    keyDesc: "Located just by the entrance door of the guest apartment.",
    keyCodeLabel: "Access code:",
    codeSurDemande: "sent to you by message before your arrival"
  },
  wifi: {
    title: "Wi-Fi Network",
    ssidLabel: "Network name (SSID):",
    passwordLabel: "Password:",
    copyTitle: "Copy password",
    surDemande: "sent to you by message before your arrival"
  },
  securite: {
    title: "Safety",
    electriciteTitle: "Electrical panel",
    electriciteDesc: "The electrical panel is located in the hallway closet.",
    incendieTitle: "Fire Safety",
    incendieDesc: "The fire extinguisher is also located in the hallway closet.",
    trousseSecoursTitle: "First Aid",
    trousseSecoursDesc: "The first aid kit is also located in the hallway closet."
  },
  commerces: {
    title: "Essential shops",
    boulangerieTitle: "Nearest bakery: Ô pain qui chante",
    boulangerieDesc: "Artisanal bread and homemade pastries\n54 Rue des Terroz, 74140 Yvoire"
  },
  horaires: {
    title: "Hours:",
    days: [
      "Closed",
      "07:00–19:00",
      "07:00–19:00",
      "07:00–19:00",
      "07:00–19:00",
      "07:00–19:00",
      "07:00–19:00"
    ],
    labels: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
  },
  instructions: {
    title: "Instructions & Check-out",
    departTitle: "Check-out",
    depart1: "Check-out is no later than <b>11:00 AM</b>.",
    depart2: "<b>Sheets, towels and bath mats:</b> Please gather them and place them in the dirty laundry basket located in the bedroom.",
    depart3: "If you used the sofa bed, please store the duvet and pillows in the provided chest.",
    depart4: "Please empty the refrigerator.",
    depart5: "Check that all lights are turned off.",
    depart6: "Please check that all windows are closed, lock the door, and <b>put the keys back in the lockbox</b> when leaving.",
    poubellesTitle: "Waste management",
    poubellesText: "Sorting bins (glass, recycling, household waste) are located 100m from the guest apartment, on the main road. Tip: You can take a shortcut through the motorcycle parking area. Please dispose of your waste in the appropriate containers before you leave.",
    poubellesBtn: "Walking route"
  },
  equipements: {
    title: "Amenities",
    cafe: {
      title: "Coffee machine",
      text: "Works with standard Nespresso capsules. Water is filled through the rear tank."
    },
    tv: {
      title: "Smart TV",
      text: "Smart TV without standard terrestrial channels. All channels are available and centralized in the Molotov app."
    },
    console: {
      title: "Retro Console",
      text: "Want to feel nostalgic? A retro video game console is plugged directly into the TV for some fun."
    }
  },
  contacts: {
    title: "Contacts & Emergencies",
    questionTitle: "A question during your stay?",
    questionText: "Do not hesitate to contact us directly on our number (call or WhatsApp):",
    urgencesTitle: "Emergency numbers",
    urgences112: "Emergencies (European number)",
    urgences15: "Medical emergency (SAMU)",
    urgences18: "Fire department"
  }
}

    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'fr',
    fallbackLng: 'fr',
    interpolation: { escapeValue: false },
  });

export default i18n;
