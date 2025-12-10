# 🚀 Guide de Démarrage Rapide

## Bienvenue !

Merci d'avoir choisi ce template pour votre Centre d'Imagerie Médicale. Ce guide vous aidera à démarrer rapidement.

## 📋 Checklist de mise en place

### 1. ✅ Vérifier les fichiers
Assurez-vous d'avoir tous les fichiers :
- [ ] index.html
- [ ] a-propos.html
- [ ] services.html
- [ ] equipe.html
- [ ] contact.html
- [ ] rendez-vous.html
- [ ] css/style.css
- [ ] js/main.js
- [ ] README.md

### 2. 🎨 Personnaliser les informations

#### A. Informations de contact
Dans **chaque page HTML**, remplacez dans le footer :
```html
<!-- Remplacer par vos vraies coordonnées -->
<li>123 Rue de la Santé, 75000 Paris</li>
<li><a href="tel:+33123456789">01 23 45 67 89</a></li>
<li><a href="mailto:contact@imagerie-medicale.fr">contact@imagerie-medicale.fr</a></li>
```

#### B. Horaires d'ouverture
Dans `contact.html` et les footers, modifiez :
```html
<div class="hours-item">
    <span class="hours-day">Lundi - Vendredi</span>
    <span class="hours-time">8h00 - 19h00</span>
</div>
```

#### C. Google Maps
Dans `contact.html`, ligne ~150, remplacez l'URL :
```html
<iframe src="VOTRE_URL_GOOGLE_MAPS_ICI" ...></iframe>
```

**Comment obtenir votre URL Google Maps :**
1. Allez sur [Google Maps](https://maps.google.com)
2. Recherchez votre adresse
3. Cliquez sur "Partager" > "Intégrer une carte"
4. Copiez le code iframe
5. Remplacez l'URL dans le fichier

#### D. Nom et logo du centre
Dans le header de chaque page :
```html
<a href="index.html" class="nav-logo">
    <i class="fas fa-heartbeat"></i>
    VOTRE NOM DE CENTRE ICI
</a>
```

### 3. 🖼️ Ajouter vos images

Le dossier `images/` est vide. Ajoutez vos photos :

**Images recommandées :**
- `logo.png` - Logo de votre centre (200x200px)
- `hero-bg.jpg` - Image de fond hero (1920x600px)
- `about.jpg` - Photo du centre (800x600px)
- `scanner.jpg` - Photo du scanner (800x600px)
- `irm.jpg` - Photo de l'IRM (800x600px)
- `equipe.jpg` - Photo de l'équipe (1200x800px)
- Profils des médecins : `dr-nom.jpg` (400x400px)

**Remplacer les placeholders :**
```html
<!-- Exemple dans a-propos.html -->
<div class="image-placeholder">
    <!-- Remplacer par : -->
    <img src="images/about.jpg" alt="Centre d'Imagerie Médicale">
</div>
```

### 4. 👨‍⚕️ Mettre à jour l'équipe médicale

Dans `equipe.html`, personnalisez chaque profil :

```html
<div class="team-card fade-in">
    <div class="team-photo">
        <img src="images/dr-votre-nom.jpg" alt="Dr. Votre Nom">
    </div>
    <div class="team-info">
        <h3 class="team-name">Dr. Votre Nom</h3>
        <p class="team-role">Radiologue Senior</p>
        <div class="team-specialties">
            <span class="specialty-tag">
                <i class="fas fa-brain"></i> Votre Spécialité
            </span>
        </div>
        <p class="team-bio">
            Votre biographie ici...
        </p>
        <ul class="team-credentials">
            <li><i class="fas fa-graduation-cap"></i> Votre formation</li>
            <li><i class="fas fa-certificate"></i> Vos diplômes</li>
        </ul>
    </div>
</div>
```

### 5. 📝 Adapter les services

Si vous ne proposez pas tous les services listés, vous pouvez :

**Option 1 : Supprimer un service**
Dans `services.html`, supprimez la section entière :
```html
<!-- À supprimer si non proposé -->
<section id="mammographie" class="service-detail section">
    ...
</section>
```

**Option 2 : Ajouter un service**
Copiez une section existante et modifiez le contenu.

### 6. 🎨 Personnaliser les couleurs

Dans `css/style.css`, ligne 15, modifiez les couleurs :

```css
:root {
    /* Remplacez le bleu par votre couleur de marque */
    --primary-color: #1E88E5;  /* Votre couleur principale */
    --primary-dark: #1565C0;   /* Version plus foncée */
    --primary-light: #42A5F5;  /* Version plus claire */
}
```

**Outils de couleur recommandés :**
- [Coolors.co](https://coolors.co) - Générateur de palettes
- [Adobe Color](https://color.adobe.com) - Roue chromatique

### 7. 📧 Configurer les formulaires

**IMPORTANT :** Les formulaires sont actuellement en mode simulation.

#### Option A : Backend PHP (recommandé)

Créez `contact-handler.php` :
```php
<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nom = htmlspecialchars($_POST['nom']);
    $email = filter_var($_POST['email'], FILTER_SANITIZE_EMAIL);
    $message = htmlspecialchars($_POST['message']);
    
    $to = "votre-email@exemple.com";
    $subject = "Nouveau message depuis le site";
    $body = "Nom: $nom\nEmail: $email\nMessage: $message";
    
    mail($to, $subject, $body);
    
    header("Location: contact.html?success=1");
}
?>
```

Puis dans `contact.html`, modifiez :
```html
<form action="contact-handler.php" method="POST">
```

#### Option B : Service tiers (plus simple)

**FormSpree** (gratuit) :
1. Inscrivez-vous sur [formspree.io](https://formspree.io)
2. Créez un formulaire
3. Copiez votre endpoint
4. Modifiez dans les HTML :

```html
<form action="https://formspree.io/f/VOTRE_ID" method="POST">
```

**Autres services :**
- Netlify Forms (si hébergé sur Netlify)
- EmailJS
- Web3Forms

### 8. 🚀 Tester le site

#### Test local
1. Ouvrez `index.html` dans votre navigateur
2. Testez tous les liens de navigation
3. Essayez les formulaires
4. Vérifiez sur mobile (F12 > Mode responsive)

#### Checklist de test
- [ ] Navigation fonctionne sur toutes les pages
- [ ] Menu mobile s'ouvre/ferme correctement
- [ ] Tous les liens sont fonctionnels
- [ ] Les formulaires se soumettent
- [ ] Les animations fonctionnent
- [ ] Le site est responsive (mobile, tablette, desktop)
- [ ] Les coordonnées sont correctes
- [ ] Google Maps affiche votre localisation

### 9. 🌐 Mettre en ligne

#### Option A : Hébergement gratuit

**GitHub Pages** (recommandé) :
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/votre-nom/imagerie.git
git push -u origin main
```
Activez Pages dans Settings > Pages

**Netlify** :
1. Glissez-déposez le dossier sur [netlify.com](https://netlify.com)
2. Site en ligne en quelques secondes !

**Vercel** :
Similaire à Netlify

#### Option B : Hébergement payant
- O2Switch (français)
- OVH
- Hostinger
- Votre hébergeur actuel

### 10. 📈 Après la mise en ligne

#### SEO de base
- [ ] Configurez Google Search Console
- [ ] Créez un compte Google My Business
- [ ] Ajoutez votre site aux annuaires médicaux
- [ ] Créez un fichier `sitemap.xml`

#### Maintenance
- [ ] Testez régulièrement les formulaires
- [ ] Mettez à jour les informations
- [ ] Vérifiez les liens
- [ ] Sauvegardez régulièrement

## 🆘 Problèmes fréquents

### Le menu mobile ne s'ouvre pas
➡️ Vérifiez que `main.js` est bien chargé :
```html
<script src="js/main.js"></script>
```

### Les icônes ne s'affichent pas
➡️ Vérifiez la connexion internet (Font Awesome est en CDN)

### Google Maps ne s'affiche pas
➡️ Remplacez l'URL par votre vraie adresse

### Les formulaires ne fonctionnent pas
➡️ Normal ! Configurez un backend (voir section 7)

### Le site ne s'affiche pas correctement
➡️ Vérifiez que tous les fichiers sont au bon endroit :
```
imagerie/
├── css/style.css  (pas css/css/style.css)
├── js/main.js     (pas js/js/main.js)
```

## 📞 Support

Si vous rencontrez des difficultés :

1. **Relisez ce guide** - La solution est souvent ici
2. **Vérifiez la console** - F12 dans le navigateur
3. **Testez dans un autre navigateur** - Parfois c'est juste un cache

## 🎉 C'est parti !

Votre site est maintenant prêt à être personnalisé et mis en ligne.

**Bon courage et félicitations pour votre nouveau site ! 🚀**

---

*Guide créé avec ❤️ pour faciliter votre mise en place*
