# 🏥 Centre d'Imagerie Médicale - Site Web Professionnel

Site web moderne et responsive pour un centre d'imagerie médicale, développé en **HTML5**, **CSS3** et **JavaScript vanilla**.

## 📋 Table des matières

- [Aperçu](#aperçu)
- [Fonctionnalités](#fonctionnalités)
- [Structure du projet](#structure-du-projet)
- [Pages](#pages)
- [Technologies](#technologies)
- [Installation](#installation)
- [Personnalisation](#personnalisation)
- [Responsive Design](#responsive-design)
- [Accessibilité](#accessibilité)
- [Navigateurs supportés](#navigateurs-supportés)

## 🎯 Aperçu

Site web complet pour un centre d'imagerie médicale offrant une présence en ligne professionnelle avec :
- Design moderne et épuré
- Navigation intuitive
- Formulaires de contact et prise de rendez-vous
- Présentation des services et de l'équipe
- Optimisé pour tous les appareils

## ✨ Fonctionnalités

### Fonctionnalités principales
- ✅ **Navigation responsive** avec menu mobile hamburger
- ✅ **Formulaire de contact** avec validation
- ✅ **Système de prise de rendez-vous en ligne**
- ✅ **Présentation détaillée des services** (Scanner, IRM, Échographie, etc.)
- ✅ **Page équipe médicale** avec profils des radiologues
- ✅ **Intégration Google Maps** pour la localisation
- ✅ **Section FAQ** avec accordéon interactif
- ✅ **Animations au scroll** pour une expérience fluide
- ✅ **Design professionnel médical** (bleu #1E88E5)

### Fonctionnalités techniques
- 📱 **100% Responsive** (Desktop, Tablette, Mobile)
- ♿ **Accessible** (navigation clavier, ARIA labels)
- ⚡ **Performance optimisée** (animations CSS, lazy loading)
- 🎨 **Design system cohérent** avec variables CSS
- 🔒 **Validation des formulaires** côté client
- 📧 **Messages de confirmation** après soumission

## 📁 Structure du projet

```
imagerie/
│
├── index.html              # Page d'accueil
├── a-propos.html          # Page À propos
├── services.html          # Page Services
├── equipe.html            # Page Équipe médicale
├── contact.html           # Page Contact & Localisation
├── rendez-vous.html       # Page Prise de rendez-vous
│
├── css/
│   └── style.css          # Styles CSS principaux
│
├── js/
│   └── main.js            # JavaScript fonctionnel
│
├── images/                # Dossier pour les images
│   └── (vide - à remplir)
│
└── README.md              # Documentation du projet
```

## 📄 Pages

### 1. **Accueil** (`index.html`)
- Hero section avec appel à l'action
- Présentation du centre
- Services en aperçu
- Statistiques clés
- Pourquoi nous choisir

### 2. **À propos** (`a-propos.html`)
- Histoire du centre
- Valeurs et mission
- Chiffres clés
- Équipements
- Certifications

### 3. **Services** (`services.html`)
- Scanner (CT-Scan)
- IRM (Imagerie par Résonance Magnétique)
- Échographie
- Radiologie standard
- Mammographie
- Consultation radiologique
- Informations pratiques

### 4. **Équipe médicale** (`equipe.html`)
- Profils des radiologues
- Spécialités et qualifications
- Manipulateurs en électroradiologie
- Personnel administratif
- Valeurs de l'équipe

### 5. **Contact** (`contact.html`)
- Informations de contact
- Formulaire de contact
- Carte Google Maps interactive
- Informations d'accès (métro, bus, voiture, vélo)
- Section accessibilité PMR
- FAQ

### 6. **Prise de rendez-vous** (`rendez-vous.html`)
- Formulaire complet de réservation
- Sélection du type d'examen
- Choix de date et heure
- Informations personnelles et médicales
- Sidebar avec informations pratiques

## 🛠️ Technologies

- **HTML5** - Structure sémantique
- **CSS3** - Styles modernes avec variables CSS, Grid, Flexbox
- **JavaScript (Vanilla)** - Interactivité sans framework
- **Font Awesome 6.4.0** - Icônes
- **Google Fonts (Poppins)** - Typographie moderne

### Bibliothèques externes (CDN)
```html
<!-- Font Awesome -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

## 🚀 Installation

### Option 1 : Ouverture directe
1. Téléchargez tous les fichiers du projet
2. Ouvrez `index.html` dans votre navigateur

### Option 2 : Serveur local
```bash
# Avec Python 3
python -m http.server 8000

# Avec Node.js (http-server)
npx http-server

# Avec PHP
php -S localhost:8000
```

Puis ouvrez `http://localhost:8000` dans votre navigateur.

## 🎨 Personnalisation

### Couleurs
Les couleurs sont définies dans les variables CSS (`:root` dans `style.css`) :

```css
:root {
    --primary-color: #1E88E5;      /* Bleu principal */
    --primary-dark: #1565C0;       /* Bleu foncé */
    --primary-light: #42A5F5;      /* Bleu clair */
    --secondary-color: #0D47A1;    /* Bleu secondaire */
}
```

### Informations de contact
Modifiez les informations dans le footer de chaque page HTML :

```html
<ul class="footer-contact">
    <li>123 Rue de la Santé, 75000 Paris</li>
    <li>01 23 45 67 89</li>
    <li>contact@imagerie-medicale.fr</li>
</ul>
```

### Google Maps
Remplacez l'URL de la carte dans `contact.html` :

```html
<iframe src="VOTRE_URL_GOOGLE_MAPS" ...></iframe>
```

### Images
Ajoutez vos images dans le dossier `images/` et remplacez les placeholders dans les fichiers HTML.

## 📱 Responsive Design

Le site est entièrement responsive avec 3 breakpoints principaux :

- **Desktop** : > 992px
- **Tablette** : 768px - 992px
- **Mobile** : < 768px

### Menu mobile
- Menu hamburger activé en dessous de 768px
- Navigation en plein écran
- Fermeture automatique au clic sur un lien

## ♿ Accessibilité

Le site respecte les bonnes pratiques d'accessibilité :

- ✅ Structure HTML sémantique
- ✅ Labels ARIA pour les éléments interactifs
- ✅ Navigation au clavier fonctionnelle
- ✅ Contraste de couleurs conforme WCAG
- ✅ Focus visible pour les éléments interactifs
- ✅ Textes alternatifs pour les images
- ✅ Taille de police lisible

## 🌐 Navigateurs supportés

- ✅ Chrome (dernières versions)
- ✅ Firefox (dernières versions)
- ✅ Safari (dernières versions)
- ✅ Edge (dernières versions)
- ✅ Opera (dernières versions)

**Note :** Internet Explorer n'est pas supporté.

## 📝 Validation des formulaires

Les formulaires incluent une validation côté client :

### Champs validés
- Email (format valide)
- Téléphone (format français)
- Date (ne peut pas être dans le passé)
- Champs requis (non vides)

### Messages de feedback
- Messages de succès en vert
- Messages d'erreur en rouge
- Validation en temps réel

## 🔧 Personnalisation avancée

### Ajouter une nouvelle page

1. Créez un nouveau fichier HTML
2. Copiez la structure d'une page existante
3. Modifiez le contenu
4. Ajoutez le lien dans la navigation :

```html
<li class="nav-item">
    <a href="nouvelle-page.html" class="nav-link">Nouvelle Page</a>
</li>
```

### Ajouter un service

Dans `services.html`, ajoutez une nouvelle section :

```html
<section id="nouveau-service" class="service-detail section">
    <div class="container">
        <div class="service-detail-content">
            <!-- Votre contenu ici -->
        </div>
    </div>
</section>
```

## 📧 Configuration des formulaires

**Important :** Les formulaires utilisent actuellement une simulation côté client. Pour les rendre fonctionnels :

### Option 1 : Backend PHP
```php
// contact.php
<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nom = $_POST['nom'];
    $email = $_POST['email'];
    // Traitement et envoi email
}
?>
```

### Option 2 : Service tiers (FormSpree, Netlify Forms, etc.)
```html
<form action="https://formspree.io/f/VOTRE_ID" method="POST">
    <!-- Champs du formulaire -->
</form>
```

## 🎯 SEO

Le site inclut des bases SEO :

- ✅ Balises meta description sur chaque page
- ✅ Titres de page descriptifs
- ✅ Structure HTML sémantique (h1, h2, etc.)
- ✅ URLs claires et descriptives
- ✅ Textes alternatifs pour les images

### Amélioration SEO recommandée
- Ajouter un fichier `robots.txt`
- Créer un sitemap XML
- Optimiser les images (compression, format WebP)
- Ajouter des données structurées (Schema.org)

## 📊 Performance

### Optimisations incluses
- CSS et JS minifiables
- Animations CSS performantes
- Lazy loading des images
- Debouncing des événements scroll

### Optimisations recommandées
- Minifier CSS/JS en production
- Compresser les images
- Activer la mise en cache serveur
- Utiliser un CDN pour les assets

## 🤝 Contribution

Pour contribuer au projet :

1. Testez sur différents navigateurs
2. Vérifiez l'accessibilité
3. Validez le HTML/CSS
4. Commentez votre code
5. Respectez la structure existante

## 📞 Support

Pour toute question ou assistance :
- 📧 Email : contact@imagerie-medicale.fr
- 📱 Téléphone : 01 23 45 67 89

## 📄 Licence

Ce projet est un template libre d'utilisation pour les centres d'imagerie médicale.

---

**Développé avec ❤️ pour le secteur de la santé**

© 2025 Centre d'Imagerie Médicale - Tous droits réservés
