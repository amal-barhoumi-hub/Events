# EventHub — Catalogue d'événements

Application Angular 21 standalone développée dans le cadre du mini-projet IACC.  
Elle permet de consulter des événements étudiants, de les filtrer par catégorie, d'afficher leurs détails et de gérer une liste de favoris.

---

## Versions utilisées

| Outil | Version |
|---|---|
| Angular | 21.2.x |
| Angular CLI | 21.2.34 |
| Node.js | 24.x |
| TypeScript | 5.x |

---

## Installation et lancement

```bash
# Cloner le dépôt
git clone https://github.com/<votre-compte>/eventhub-angular21-barhoumi-amal.git
cd eventhub-amal-barhoumi

# Installer les dépendances
npm install

# Lancer le serveur de développement
ng serve

# Ouvrir dans le navigateur
# http://localhost:4200
```

---

## Structure des composants

```
src/app/
├── models/
│   └── event.model.ts          Interface TypeScript Event
├── data/
│   └── events.data.ts          Tableau de 8 événements mockés
├── components/
│   ├── header/                 Barre de navigation sticky avec routerLink et routerLinkActive
│   ├── event-list/             Page principale : grille d'événements, filtre catégorie, compteur favoris
│   └── event-card/             Carte individuelle : reçoit un Event via input(), émet toggleFavorite via output()
└── pages/
    ├── event-details/          Détail d'un événement récupéré via input() + withComponentInputBinding()
    ├── about/                  Page de présentation chargée en lazy loading
    └── not-found/              Page 404 affichée sur toute URL inconnue (**)
```

### Rôle de chaque composant

- **HeaderComponent** — affiche le logo, le titre et les liens de navigation avec mise en évidence du lien actif.
- **EventListComponent** — liste tous les événements, gère le filtre de catégorie et les favoris via Signals.
- **EventCardComponent** — présente une carte d'événement ; communique avec le parent via `input()` et `output()`.
- **EventDetailsComponent** — affiche le détail complet d'un événement identifié par l'`id` de la route ; gère le cas inexistant.
- **AboutComponent** — page statique de présentation, chargée en lazy loading (`loadComponent`).
- **NotFoundComponent** — page 404 capturant toutes les URLs non reconnues.

---

## Fonctionnalités réalisées

| # | Fonctionnalité | Notions Angular |
|---|---|---|
| A1 | Projet standalone Angular 21 | `ng new`, `provideRouter` |
| A2 | Header avec navigation | `RouterLink`, `RouterLinkActive` |
| A3 | Composants EventList, EventCard, EventDetails, NotFound | Architecture standalone |
| B4 | Données mockées, Signal favoris et compteur | `signal()`, `computed()` |
| B5 | Affichage `@for` avec `track`, `@empty` | Control flow |
| B6 | `input()` dans EventCard, pipes `date`, `currency`, `uppercase` | Input signal, pipes |
| B7 | Bouton favoris, `output()`, `update()`, `@if/@else`, `[class.active]` | Output signal, Signals |
| B8 | Filtre catégorie par Signal | `signal()`, `computed()` |
| C9 | Routes `/events`, `/events/:id`, `/about`, `**`, redirection `/` | `Routes`, `redirectTo` |
| C10 | `<router-outlet>`, `routerLink`, `routerLinkActive` | Routing |
| C11 | Lien détail dans la carte, récupération `id` via `input()` | `withComponentInputBinding()` |
| C12 | Lazy loading d'`AboutComponent` | `loadComponent()` |
| D13 | CSS responsive : grid, flexbox, media queries | CSS3 |

---

## Auteure

**Amal Barhoumi** — IACC, 2026
