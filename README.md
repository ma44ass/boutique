# API Boutique

API REST avec Node.js, Express, Prisma 8 et PostgreSQL. Projet en binôme : Selma et Assma.

## Installation

Prérequis : Node.js 22.18+ ou 24.11+, PostgreSQL 15+.

1. `npm install`
2. Créer une base PostgreSQL vide `boutique_p8`
3. Copier `.env.example` vers `.env` et renseigner `DATABASE_URL` & `PORT`
4. `npx prisma contract emit`
5. `npx prisma db migrate`
6. `npm run dev`

L'API démarre sur http://localhost:PORT.

## Endpoints et répartition

| Ressource | URL | Propriétaire |
|---|---|---|
| Catégories | /categories | Selma |
| Produits | /produits | Selma |
| Avis | /avis | Selma |
| Clients | /clients | Assma |
| Commandes | /commandes | Assma |
| Lignes de commande | /lignes-commande | Assma |

Chaque ressource propose :

| Méthode | Chemin | Action | Succès |
|---|---|---|---|
| GET | / | liste | 200 |
| GET | /:id | détail | 200 |
| POST | / | création | 201 |
| PATCH | /:id | modification | 200 |
| DELETE | /:id | suppression | 200 |

Erreurs : 400 (données invalides), 404 (introuvable), 500 (erreur serveur).

Filtres sur `/produits` : `categorieId`, `q`, `tri` (id, nom, prix), `ordre` (asc, desc), `page`, `limit`.

## Structure

- `src/routes` : requêtes et réponses
- `src/services` : accès à la base
- `src/schemas` : validation Zod
- `src/middlewares` : validation et erreurs
- `src/prisma` : contrat et client Prisma

## Tests

Voir `tests.http` (extension REST Client de VS Code).