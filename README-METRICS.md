# Guide de Monitoring avec Traefik + Prometheus + Grafana

## Configuration terminée ✓

Votre application est maintenant configurée avec un système complet de monitoring.

## Démarrage

```bash
# Construire et démarrer tous les services
docker-compose up -d --build

# Vérifier que tout fonctionne
docker-compose ps
```

## Accès aux services

| Service | URL | Description |
|---------|-----|-------------|
| **Application React** | http://localhost | Votre application avec la page Hello |
| **Page Hello** | http://localhost/hello | La page que vous souhaitez monitorer |
| **Traefik Dashboard** | http://localhost:8080 | Dashboard Traefik avec vue d'ensemble |
| **Prometheus** | http://localhost:9090 | Interface Prometheus pour les requêtes |
| **Grafana** | http://localhost:3001 | Visualisation des métriques |
| **Portainer** | http://localhost:9000 | Gestion des conteneurs Docker |

## Configuration Grafana

### 1. Première connexion
- URL: http://localhost:3001
- Username: `admin`
- Password: `admin`

### 2. Ajouter Prometheus comme source de données
1. Cliquer sur **Configuration** (⚙️) > **Data Sources**
2. Cliquer sur **Add data source**
3. Sélectionner **Prometheus**
4. Dans **URL**, entrer: `http://prometheus:9090`
5. Cliquer sur **Save & Test**

### 3. Requêtes Prometheus utiles pour compter les visites /hello

#### Nombre total de requêtes vers l'application
```promql
traefik_service_requests_total{service="app@docker"}
```

#### Requêtes par seconde
```promql
rate(traefik_service_requests_total{service="app@docker"}[1m])
```

#### Temps de réponse moyen
```promql
traefik_service_request_duration_seconds_sum{service="app@docker"} / traefik_service_request_duration_seconds_count{service="app@docker"}
```

#### Distribution des codes HTTP
```promql
traefik_service_requests_total{service="app@docker"}
```

### 4. Créer un Dashboard

1. Cliquer sur **Create** (+) > **Dashboard**
2. Cliquer sur **Add new panel**
3. Dans la requête, coller une des requêtes ci-dessus
4. Personnaliser le graphique
5. Cliquer sur **Apply** puis **Save**

## Métriques Traefik disponibles

Traefik expose plusieurs métriques intéressantes :

- `traefik_service_requests_total` : Nombre total de requêtes
- `traefik_service_request_duration_seconds` : Durée des requêtes
- `traefik_entrypoint_requests_total` : Requêtes par point d'entrée
- `traefik_router_requests_total` : Requêtes par router

## Tester le comptage

1. Ouvrez http://localhost/hello dans votre navigateur
2. Rafraîchissez la page plusieurs fois (F5)
3. Allez sur Grafana : http://localhost:3001
4. Créez un panel avec la requête :
   ```promql
   traefik_service_requests_total{service="app@docker"}
   ```
5. Vous verrez le compteur augmenter à chaque visite !

## Note importante sur React Router

⚠️ **Votre application utilise React Router côté client**. Cela signifie :
- La navigation de `/` vers `/hello` se fait **côté client** (pas de nouvelle requête HTTP)
- Traefik ne voit qu'une seule requête HTTP initiale
- Les changements de route via les liens React (`<Link>`) ne génèrent pas de nouvelles requêtes

### Pour compter les vraies visites HTTP :
1. **Rechargez la page** (F5) sur `/hello`
2. **Tapez l'URL** directement : http://localhost/hello
3. **Ouvrez dans un nouvel onglet**

Seules ces actions génèrent de vraies requêtes HTTP que Traefik peut compter.

## Arrêter les services

```bash
# Arrêter tous les services
docker-compose down

# Arrêter et supprimer les volumes (⚠️ efface les données)
docker-compose down -v
```

## Architecture

```
Utilisateur
    ↓
Traefik (Port 80) → Expose métriques (Port 8080/metrics)
    ↓                       ↓
Application React    Prometheus (scrape les métriques)
                            ↓
                     Grafana (visualise)
```
