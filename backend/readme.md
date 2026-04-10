# Book Store

Application full-stack de gestion de livres avec:

- un frontend React + Vite
- un backend Express + MongoDB
- une authentification Keycloak
- un panier simple cote frontend

## Structure du projet

```text
book-store/
|-- backend/
|-- frontend/
`-- docker-compose.yaml
```

## Stack technique

### Frontend

- React 19
- Vite
- React Router
- Axios
- Keycloak JS

### Backend

- Node.js
- Express
- Mongoose
- JOSE pour verifier les tokens JWT
- CORS
- Dotenv

### Services

- MongoDB
- Mongo Express
- Keycloak

## Fonctionnalites principales

- affichage de la liste des livres
- affichage du detail d'un livre
- ajout d'un livre
- modification d'un livre
- suppression d'un livre
- gestion des categories
- panier cote frontend
- protection des routes backend avec Keycloak
- restriction ADMIN pour modifier et supprimer

## URLs par defaut

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:4003`
- MongoDB: `mongodb://localhost:27017/booksdb`
- Mongo Express: `http://localhost:8081`
- Keycloak: `http://localhost:8085`

## Configuration backend

Le backend utilise ces valeurs:

```env
MONGO_URI=mongodb://localhost:27017/booksdb
PORT=4000
```

Note importante:

- dans le code, le serveur demarre actuellement sur le port `4003`
- la variable `PORT` existe dans `.env`, mais n'est pas encore utilisee dans `server.js`

## Lancer le projet en local

### 1. Demarrer les services Docker

Depuis la racine du projet:

```bash
docker compose up -d mongodb mongo-express keycloak
```

### 2. Lancer le backend

```bash
cd backend
npm install
npm run dev
```

Le backend sera disponible sur:

```text
http://localhost:4003
```

### 3. Lancer le frontend

Dans un autre terminal:

```bash
cd frontend
npm install
npm run dev
```

## Lancer tout avec Docker

Depuis la racine:

```bash
docker compose up --build
```

Services demarres:

- `mongodb`
- `mongo-express`
- `keycloak`
- `backend`

Le frontend n'est pas encore dockerise dans `docker-compose.yaml`.

## Authentification Keycloak

Le projet frontend et backend pointent tous les deux vers:

- URL Keycloak: `http://localhost:8085`
- Realm: `bookstore_realm`

Le frontend utilise le client:

- `ecommerce-frontend`

### Comptes admin par defaut

Pour acceder a l'interface d'administration Keycloak:

- username: `admin`
- password: `admin`

### A configurer dans Keycloak

Pour que l'application fonctionne correctement, il faut creer:

- le realm `bookstore_realm`
- le client `ecommerce-frontend`
- les roles necessaires, surtout `ADMIN`
- les utilisateurs avec les roles adequats

## API principale

### Books

Base URL:

```text
/api/books
```

Routes:

- `GET /api/books` : liste des livres
- `GET /api/books/:id` : detail d'un livre
- `POST /api/books` : creer un livre
- `PUT /api/books/:id` : modifier un livre (`ADMIN`)
- `DELETE /api/books/:id` : supprimer un livre (`ADMIN`)

Tous les endpoints `/api/books` demandent un token Keycloak valide.

### Categories

Base URL:

```text
/api/categories
```

Routes:

- `GET /api/categories`
- `POST /api/categories`

## Modele Book

Un livre contient principalement:

- `title`
- `author`
- `price`
- `image`
- `description`
- `category`
- `published_at`

## Remarques

- les routes categories ne sont pas protegees actuellement
- les routes books sont toutes protegees par authentification
- seules les operations `PUT` et `DELETE` sont limitees au role `ADMIN`
- le frontend ajoute automatiquement le token dans les requetes Axios

## Pistes d'amelioration

- utiliser `process.env.PORT` dans le backend
- ajouter un fichier d'exemple `.env.example`
- dockeriser le frontend
- ajouter validation des donnees et gestion d'erreurs plus complete
- ajouter tests backend et frontend
