/*=============================================
  Centre d'Imagerie Médicale - JavaScript
  Fonctionnalités interactives du site
=============================================*/

// ============================================
// 1. INITIALISATION AU CHARGEMENT DU DOM
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Initialiser toutes les fonctionnalités
    initNavigation();
    initScrollEffects();
    initFAQ();
    initForms();
    initAnimations();
    setMinDate();
});

// ============================================
// 2. NAVIGATION MOBILE
// ============================================
function initNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navClose = document.getElementById('nav-close');
    const navLinks = document.querySelectorAll('.nav-link');

    // Ouvrir le menu mobile
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.add('show-menu');
        });
    }

    // Fermer le menu mobile
    if (navClose) {
        navClose.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    }

    // Fermer le menu lors du clic sur un lien
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    });

    // Fermer le menu si on clique en dehors
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navMenu.classList.remove('show-menu');
        }
    });
}

// ============================================
// 3. EFFETS DE SCROLL
// ============================================
function initScrollEffects() {
    const header = document.getElementById('header');
    
    // Effet scroll sur le header
    window.addEventListener('scroll', () => {
        if (window.scrollY >= 80) {
            header.classList.add('scroll-header');
        } else {
            header.classList.remove('scroll-header');
        }
    });

    // Smooth scroll pour les ancres
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Ignorer les liens vides ou #
            if (href === '#' || href === '') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = target.offsetTop - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// 4. FAQ ACCORDION
// ============================================
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        if (question) {
            question.addEventListener('click', () => {
                // Fermer les autres éléments
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });

                // Toggle l'élément actuel
                item.classList.toggle('active');
            });
        }
    });
}

// ============================================
// 5. GESTION DES FORMULAIRES
// ============================================
function initForms() {
    // Formulaire de contact
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }

    // Formulaire de rendez-vous
    const appointmentForm = document.getElementById('appointmentForm');
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', handleAppointmentSubmit);
    }

    // Validation en temps réel
    const inputs = document.querySelectorAll('.form-input, .form-select, .form-textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });

        input.addEventListener('input', function() {
            if (this.classList.contains('invalid')) {
                validateField(this);
            }
        });
    });
}

// ============================================
// 6. SOUMISSION FORMULAIRE DE CONTACT
// ============================================
function handleContactSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    const messageDiv = document.getElementById('formMessage');

    // Validation
    if (!validateForm(form)) {
        showMessage(messageDiv, 'Veuillez remplir tous les champs obligatoires correctement.', 'error');
        return;
    }

    // Animation du bouton
    const submitBtn = form.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
    submitBtn.disabled = true;

    // Simulation d'envoi (remplacer par un vrai appel API)
    setTimeout(() => {
        // Succès
        showMessage(messageDiv, 'Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.', 'success');
        form.reset();
        
        // Réinitialiser le bouton
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        // Faire défiler vers le message
        messageDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 1500);
}

// ============================================
// 7. SOUMISSION FORMULAIRE DE RENDEZ-VOUS
// ============================================
function handleAppointmentSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    const messageDiv = document.getElementById('appointmentMessage');

    // Validation
    if (!validateForm(form)) {
        showMessage(messageDiv, 'Veuillez remplir tous les champs obligatoires correctement.', 'error');
        return;
    }

    // Animation du bouton
    const submitBtn = form.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
    submitBtn.disabled = true;

    // Récupération des données
    const appointmentData = {
        service: formData.get('service'),
        date: formData.get('date'),
        heure: formData.get('heure'),
        nom: formData.get('nom'),
        prenom: formData.get('prenom'),
        telephone: formData.get('telephone'),
        email: formData.get('email'),
        urgence: formData.get('urgence') === 'on'
    };

    // Simulation d'envoi (remplacer par un vrai appel API)
    setTimeout(() => {
        // Succès
        const message = appointmentData.urgence 
            ? 'Votre demande de rendez-vous urgent a été enregistrée. Notre équipe vous contactera dans les plus brefs délais.'
            : 'Votre demande de rendez-vous a été enregistrée avec succès ! Nous vous confirmerons la date et l\'heure définitives sous 24h par email ou téléphone.';
        
        showMessage(messageDiv, message, 'success');
        form.reset();
        
        // Réinitialiser le bouton
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        // Faire défiler vers le message
        messageDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 2000);
}

// ============================================
// 8. VALIDATION DES FORMULAIRES
// ============================================
function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');

    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });

    return isValid;
}

// ============================================
// 9. VALIDATION D'UN CHAMP
// ============================================
function validateField(field) {
    const value = field.value.trim();
    const type = field.type;
    let isValid = true;

    // Champ requis
    if (field.hasAttribute('required') && value === '') {
        isValid = false;
    }

    // Validation email
    if (type === 'email' && value !== '') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        isValid = emailRegex.test(value);
    }

    // Validation téléphone
    if (type === 'tel' && value !== '') {
        const phoneRegex = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;
        isValid = phoneRegex.test(value.replace(/\s/g, ''));
    }

    // Validation date (ne doit pas être dans le passé)
    if (type === 'date' && value !== '' && field.id === 'date') {
        const selectedDate = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        isValid = selectedDate >= today;
    }

    // Appliquer les styles de validation
    if (isValid) {
        field.classList.remove('invalid');
        field.classList.add('valid');
    } else {
        field.classList.remove('valid');
        field.classList.add('invalid');
    }

    return isValid;
}

// ============================================
// 10. AFFICHAGE DES MESSAGES
// ============================================
function showMessage(element, message, type) {
    if (!element) return;

    element.textContent = message;
    element.className = 'form-message ' + type;
    element.style.display = 'block';

    // Masquer après 8 secondes
    setTimeout(() => {
        element.style.display = 'none';
    }, 8000);
}

// ============================================
// 11. ANIMATIONS D'APPARITION AU SCROLL
// ============================================
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observer tous les éléments avec la classe fade-in
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });
}

// ============================================
// 12. DÉFINIR LA DATE MINIMALE (AUJOURD'HUI)
// ============================================
function setMinDate() {
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        const minDate = `${year}-${month}-${day}`;
        dateInput.setAttribute('min', minDate);
    }
}

// ============================================
// 13. GESTION DU SCROLL HEADER
// ============================================
// Ajouter une classe au header lors du scroll
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (header) {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        } else {
            header.style.boxShadow = '0 2px 4px rgba(0,0,0,0.08)';
        }
    }
});

// ============================================
// 14. AMÉLIORATION DE L'EXPÉRIENCE UTILISATEUR
// ============================================

// Ajouter un loader lors du chargement de la page
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Gérer les erreurs d'images
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        this.style.display = 'none';
        console.warn('Image non trouvée:', this.src);
    });
});

// ============================================
// 15. CONSOLE LOG POUR LE DÉVELOPPEMENT
// ============================================
console.log('%c🏥 Centre d\'Imagerie Médicale', 'color: #1E88E5; font-size: 20px; font-weight: bold;');
console.log('%cSite web développé avec HTML, CSS et JavaScript', 'color: #666; font-size: 12px;');
console.log('%c✓ Navigation initialisée', 'color: #4CAF50;');
console.log('%c✓ Formulaires initialisés', 'color: #4CAF50;');
console.log('%c✓ Animations initialisées', 'color: #4CAF50;');

// ============================================
// 16. FONCTIONS UTILITAIRES
// ============================================

/**
 * Formater un numéro de téléphone français
 * @param {string} phone - Numéro de téléphone
 * @returns {string} - Numéro formaté
 */
function formatPhoneNumber(phone) {
    const cleaned = phone.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})$/);
    if (match) {
        return match.slice(1).join(' ');
    }
    return phone;
}

/**
 * Formater une date en français
 * @param {string} dateString - Date au format ISO
 * @returns {string} - Date formatée
 */
function formatDateFR(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('fr-FR', options);
}

/**
 * Débounce pour optimiser les performances
 * @param {Function} func - Fonction à débouncer
 * @param {number} wait - Temps d'attente en ms
 * @returns {Function}
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ============================================
// 17. GESTION DES COOKIES (OPTIONNEL)
// ============================================

/**
 * Définir un cookie
 * @param {string} name - Nom du cookie
 * @param {string} value - Valeur
 * @param {number} days - Durée en jours
 */
function setCookie(name, value, days) {
    const expires = new Date();
    expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`;
}

/**
 * Récupérer un cookie
 * @param {string} name - Nom du cookie
 * @returns {string|null}
 */
function getCookie(name) {
    const nameEQ = name + '=';
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
}

// ============================================
// 18. ACCESSIBILITÉ
// ============================================

// Gérer la navigation au clavier
document.addEventListener('keydown', function(e) {
    // Échap pour fermer le menu mobile
    if (e.key === 'Escape') {
        const navMenu = document.getElementById('nav-menu');
        if (navMenu && navMenu.classList.contains('show-menu')) {
            navMenu.classList.remove('show-menu');
        }
    }
});

// Focus visible pour l'accessibilité
document.body.addEventListener('mousedown', function() {
    document.body.classList.add('using-mouse');
});

document.body.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        document.body.classList.remove('using-mouse');
    }
});

// ============================================
// 19. PERFORMANCE
// ============================================

// Lazy loading des images (natif)
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src || img.src;
    });
} else {
    // Fallback pour les navigateurs plus anciens
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ============================================
// 20. EXPORT POUR UTILISATION MODULAIRE
// ============================================

// Si vous utilisez des modules ES6, vous pouvez exporter les fonctions
// export { formatPhoneNumber, formatDateFR, showMessage };

// ============================================
// FIN DU FICHIER JAVASCRIPT
// ============================================
