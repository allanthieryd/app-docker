# Exécuter le conteneur de l'application

Pour exécuter le conteneur de l'application, vous pouvez utiliser les commandes suivantes :

```bash
docker build -t docker-app .
docker run -p 3000:3000 docker-app
```

Cela va créer un conteneur Docker qui exécute l'application et expose le port 3000 du conteneur sur le port 3000 de votre machine.

# Exécuter l'application localement

Pour exécuter l'application localement, vous pouvez utiliser les commandes suivante :

```bash
npm install
npm run dev
```

# Lancer les services de monitoring

```bash
 docker compose up -d
```

# Arrêter les services de monitoring

```bash
 docker compose down
```
