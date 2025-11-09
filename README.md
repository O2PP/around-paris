# arOund - Événements autour de toi 🎉

Application PWA mobile-first pour découvrir les événements Facebook publics en région parisienne.

## 🚀 Stack Technique

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **Tailwind CSS**
- **Mapbox GL JS**
- **PWA** (installable)

## 📦 Installation

```bash
# Installer les dépendances
npm install

# Créer le fichier .env.local
echo "NEXT_PUBLIC_MAPBOX_TOKEN=ton_token_mapbox" > .env.local

# Lancer en développement
npm run dev
```

L'app sera accessible sur [http://localhost:3000](http://localhost:3000)

## 🎯 Fonctionnalités

### ✅ Implémenté
- 🗺️ Carte interactive Mapbox (style Dark)
- 📍 Géolocalisation automatique
- 📌 Marqueurs personnalisés (point d'exclamation)
- 🎴 Popups interactifs avec image, date, lieu
- ❤️ Système de favoris (localStorage)
- 🔍 Filtres temporels (aujourd'hui, demain, weekend, semaine, mois)
- 📏 Rayon de recherche ajustable (1-20km)
- 🧭 Itinéraire vers événement (Google/Apple Maps)
- 📤 Partage d'événement
- 📱 Design mobile-first responsive
- 🌙 Mode sombre par défaut
- ⚡ Performance optimisée

### 📊 Données
- **325 événements** en région parisienne
- Tous avec coordonnées GPS valides
- 99.7% avec images
- Dates en novembre 2025

## 🎨 Design

- **Couleurs** : Dark (#0a0a0a) + Primary (#6366f1)
- **Typographie** : System fonts
- **Style** : Minimaliste, moderne, esthétique jeune
- **Animations** : Transitions fluides, hover effects

## 📱 PWA

L'app est installable sur mobile :
1. Ouvre dans Safari/Chrome
2. "Ajouter à l'écran d'accueil"
3. Lance comme une app native

## 🚀 Déploiement Vercel

```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel

# Ajouter le token Mapbox dans les variables d'environnement Vercel
# Dashboard > Settings > Environment Variables
# NEXT_PUBLIC_MAPBOX_TOKEN = ton_token
```

## 📂 Structure

```
src/
├── app/
│   ├── layout.tsx       # Layout principal
│   ├── page.tsx         # Page d'accueil
│   └── globals.css      # Styles globaux
├── components/
│   ├── Map.tsx          # Carte Mapbox
│   ├── EventPopup.tsx   # Popup événement
│   ├── FilterPanel.tsx  # Panel de filtres
│   └── FavoritesPanel.tsx # Panel favoris
├── lib/
│   └── utils.ts         # Fonctions utilitaires
├── types/
│   └── event.ts         # Types TypeScript
└── data/
    └── events.json      # 325 événements
```

## 🔧 Configuration

### Mapbox
- Token dans `.env.local`
- Style : `mapbox://styles/mapbox/dark-v11`
- Quota gratuit : 50k vues/mois

### Tailwind
- Dark mode par défaut
- Couleurs personnalisées (primary, dark)
- Composants réutilisables

## 📝 TODO (Améliorations futures)

- [ ] Mode clair/sombre toggle
- [ ] Recherche par nom d'événement
- [ ] Filtres par catégorie
- [ ] Notifications push
- [ ] Sync favoris entre appareils (backend)
- [ ] Mode offline complet
- [ ] Animations avancées
- [ ] A/B testing styles de carte

## 🐛 Bugs connus

Aucun pour le moment ! 🎉

## 📄 Licence

Privé - Olivier de Plas

---

**Développé avec ❤️ par Obvious AI**
