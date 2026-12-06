# TaskFlow — Gestionnaire de tâches

Application web simple de gestion des tâches, construite avec Node.js, Express, EJS et MongoDB.

## Fonctionnalités
- Ajouter une tâche
- Marquer une tâche comme terminée / à faire
- Supprimer une tâche
- Stockage persistant dans MongoDB

## Démarrage avec Docker

Prérequis : Docker et Docker Compose.

Depuis le dossier du projet :

```bash
docker compose up --build
```

Accès :
- Application : http://localhost:3000
- Mongo Express : http://localhost:8081

Pour arrêter les conteneurs :

```bash
docker compose down
```

Pour arrêter et supprimer aussi les données MongoDB :

```bash
docker compose down -v
```

## Démarrage sans Docker

Prérequis : Node.js 20+ et MongoDB.

```bash
npm install
cp .env.example .env
npm start
```

L'application sera disponible sur http://localhost:3000.

## Structure

```text
.
├── public/
│   └── styles.css
├── views/
│   └── index.ejs
├── server.js
├── package.json
├── Dockerfile
├── docker-compose.yml
└── README.md
```

> Mongo Express est exposé sur le port 8081 sans authentification pour faciliter le développement local. Ne l'exposez pas publiquement en production sans sécurisation.
