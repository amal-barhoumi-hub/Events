import { Event } from '../models/event.model';

export const EVENTS: Event[] = [
  {
    id: 1,
    title: 'Atelier TypeScript Avancé',
    category: 'Atelier',
    date: '2026-11-15',
    place: 'Campus Universitaire - Salle A12',
    price: 0,
    imageUrl: 'assets/event1.jpg',
    description: 'Plongez dans les fonctionnalités avancées de TypeScript : génériques, décorateurs, types conditionnels et bien plus. Atelier pratique avec exercices en temps réel.'
  },
  {
    id: 2,
    title: 'Conférence Intelligence Artificielle 2026',
    category: 'Conférence',
    date: '2026-12-05',
    place: 'Amphithéâtre Principal',
    price: 15,
    imageUrl: 'assets/event2.jpg',
    description: 'Les dernières avancées en IA générative, LLMs et leurs applications industrielles. Intervenants issus de grandes entreprises tech et de laboratoires de recherche.'
  },
  {
    id: 3,
    title: 'Tournoi de Football Inter-Associations',
    category: 'Sport',
    date: '2026-11-22',
    place: 'Terrain Omnisports du Campus',
    price: 5,
    imageUrl: 'assets/event3.jpg',
    description: 'Tournoi annuel entre les associations étudiantes. Inscrivez votre équipe de 7 joueurs et participez à une journée de compétition amicale.'
  },
  {
    id: 4,
    title: 'Atelier Design UX/UI',
    category: 'Atelier',
    date: '2026-12-10',
    place: 'Fab Lab - Bâtiment Innovation',
    price: 0,
    imageUrl: 'assets/event4.jpg',
    description: 'Découvrez les principes du design centré utilisateur, créez vos premières maquettes sur Figma et apprenez à conduire des tests utilisateurs efficaces.'
  },
  {
    id: 5,
    title: 'Conférence Développement Durable',
    category: 'Conférence',
    date: '2027-01-20',
    place: 'Salle des Conférences - RDC',
    price: 10,
    imageUrl: 'assets/event5.jpg',
    description: 'Comment les entreprises tech peuvent-elles réduire leur empreinte carbone ? Table ronde avec experts en green IT et responsables RSE.'
  },
  {
    id: 6,
    title: 'Hackathon Web 48h',
    category: 'Compétition',
    date: '2027-02-14',
    place: 'Open Space - Bâtiment Numérique',
    price: 0,
    imageUrl: 'assets/event6.jpg',
    description: 'Formez des équipes de 3 à 5 personnes et relevez le défi : concevoir et développer une application web complète en 48 heures. Prix à gagner !'
  },
  {
    id: 7,
    title: 'Rencontre Alumni & Networking',
    category: 'Rencontre',
    date: '2027-03-05',
    place: 'Hall d\'honneur',
    price: 8,
    imageUrl: 'assets/event7.jpg',
    description: 'Rencontrez les anciens étudiants devenus professionnels dans les domaines du numérique, de l\'entrepreneuriat et de la recherche. Occasion unique de tisser des liens.'
  },
  {
    id: 8,
    title: 'Atelier Angular & Signals',
    category: 'Atelier',
    date: '2027-04-12',
    place: 'Salle Informatique B08',
    price: 0,
    imageUrl: 'assets/event8.jpg',
    description: 'Maîtrisez la réactivité dans Angular 21 avec les Signals. Du signal() de base aux computed() et effect(), passez à la pratique avec un mini-projet guidé.'
  }
];
