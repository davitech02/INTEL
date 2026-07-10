# Site web Int-Ar — v2

Site vitrine **multi-pages, statique et optimisé SEO**, conforme au cahier des charges de refonte.
Architecture volontairement choisie en HTML réel (et non en SPA React) pour corriger le problème
d'invisibilité aux moteurs de recherche : chaque page est un document indexable avec ses propres
balises meta, son canonical et son schema markup.

## Structure des fichiers

```
intel-ar/
├── index.html          Accueil (hero, expertises, pourquoi, secteurs, solutions, CTA)
├── a-propos.html       Présentation, mission, vision, valeurs, présence internationale
├── solutions.html      Performance, transformation, décision, développement, IA, produits
├── secteurs.html       9 secteurs (enjeux / services adaptés / bénéfices)
├── ressources.html     Blog filtrable (articles, guides, études de cas, actualités, livres blancs)
├── contact.html        Formulaire complet + prise de rendez-vous
├── sitemap.xml         Plan du site pour Google
├── robots.txt          Directives d'indexation
└── assets/
    ├── styles.css      Design system complet (palette + Poppins/Inter)
    └── script.js       Menu mobile, animations, filtre blog, formulaire
```

## Aperçu local

Décompressez l'archive puis ouvrez `index.html` dans un navigateur. La navigation entre les pages
fonctionne directement. Pour un rendu strictement identique à la production, servez le dossier :

```bash
cd intel-ar
python3 -m http.server 8080   # puis ouvrir http://localhost:8080
```

## À personnaliser avant la mise en ligne

1. **Domaine** — domaine principal configuré : `https://www.int-ar.com` (canonical, OG, sitemap, JSON-LD). Pensez à configurer la redirection 301 du `.ca` vers le `.com` chez votre hébergeur (LWS).
2. **Coordonnées** — e-mail configuré : `infos@int-ar.com`. Adresses : Lévis (Canada) et Douala (Cameroun). À compléter si besoin : numéros de téléphone (dans `contact.html` et le pied de page).
3. **LinkedIn** — l'URL `linkedin.com/company/intel-ar` (en-tête JSON-LD + liens sociaux).
4. **Prise de rendez-vous** — dans `contact.html`, remplacer le `href="#"` du bouton
   « Réserver un créneau » par votre lien **Calendly** ou **Microsoft Bookings**.
5. **Formulaire de contact** — actuellement géré en front (message de confirmation). Le brancher à
   un service d'envoi (Formspree, un endpoint serveur, ou un connecteur courriel).
6. **Google Analytics / Search Console** — ajouter le script de mesure avant `</head>` et soumettre
   le `sitemap.xml` dans Search Console.
7. **Ressources** — les articles sont des exemples ; remplacer par vos contenus réels et
   ajouter une image dans `.thumb` si souhaité.

## SEO déjà en place

Balises `title` et `meta description` uniques par page · canonical · Open Graph · `lang="fr"` ·
HTML sémantique · `sitemap.xml` · `robots.txt` · données structurées JSON-LD (Organization,
ItemList, ContactPage) · favicon SVG · chargement rapide (aucune dépendance lourde).

## Évolution vers Next.js

Le code est structuré pour une migration directe : chaque page HTML devient une route, l'en-tête et
le pied de page se factorisent en composant `Layout`, et `styles.css` se transpose en CSS global ou
tokens Tailwind. La palette et la typographie sont déjà centralisées en variables CSS.
```
--blue:#1565D8  --turquoise:#0BC5B8  --navy:#0F2E6D  --gray-light:#F5F7FA
```

## Pistes prévues par le cahier (évolutions futures)

Portail client · espace membre · démonstrations en ligne · SaaS Int-Ar · centre de support ·
Académie Int-Ar. L'architecture statique sépare clairement le site vitrine de ces futurs modules
applicatifs, qui pourront être ajoutés en sous-domaines ou sous-dossiers sans refonte.
