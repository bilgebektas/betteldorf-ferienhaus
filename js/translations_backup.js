// ===== Translation System for BetteldorfFerienhaus =====

const translations = {
    de: {
        // Navigation
        'nav-home': 'Startseite',
        'nav-about': 'Über uns',
        'nav-gallery': 'Galerie',
        'nav-amenities': 'Ausstattung',
        'nav-location': 'Lage',
        'nav-contact': 'Kontakt',
        'nav-book': 'Jetzt Buchen',

        // Hero Section
        'hero-title': 'Willkommen im BetteldorfFerienhaus',
        'hero-subtitle': 'Gemütliches Ferienhaus in der wunderschönen Vulkaneifel - Perfekt für Gruppen bis zu 10 Personen',
        'hero-adventure': 'Ideal für Karavaner, Radfahrer, Motorradfahrer und Wanderer',
        'hero-book': 'Jetzt Buchen',
        'hero-gallery': 'Galerie ansehen',

        // Contact
        'contact-title': 'Kontakt',
        'contact-subtitle': 'Haben Sie Fragen? Wir helfen gerne!',
        'contact-email': 'E-Mail',
        'contact-phone': 'Telefon',
        'contact-mobile': 'Mobil',
        'contact-landline': 'Festnetz',
        'contact-address': 'Adresse',
        'contact-form-title': 'Nachricht senden',
        'contact-name': 'Name',
        'contact-subject': 'Betreff',
        'contact-message': 'Nachricht',
        'contact-send': 'Nachricht senden'
    },

    en: {
        // Navigation
        'nav-home': 'Home',
        'nav-about': 'About',
        'nav-gallery': 'Gallery',
        'nav-amenities': 'Amenities',
        'nav-location': 'Location',
        'nav-contact': 'Contact',
        'nav-book': 'Book Now',

        // Hero Section
        'hero-title': 'Welcome to BetteldorfFerienhaus',
        'hero-subtitle': 'Cozy holiday home in the beautiful Volcanic Eifel - Perfect for groups up to 10 people',
        'hero-adventure': 'Ideal for caravanners, cyclists, motorcyclists and hikers',
        'hero-book': 'Book Now',
        'hero-gallery': 'View Gallery',

        // Contact
        'contact-title': 'Contact',
        'contact-subtitle': 'Have questions? We\'re happy to help!',
        'contact-email': 'Email',
        'contact-phone': 'Phone',
        'contact-mobile': 'Mobile',
        'contact-landline': 'Landline',
        'contact-address': 'Address',
        'contact-form-title': 'Send message',
        'contact-name': 'Name',
        'contact-subject': 'Subject',
        'contact-message': 'Message',
        'contact-send': 'Send message'
    }
};

// Current language
let currentLanguage = 'de';

// Language switching function
function changeLanguage(lang) {
    currentLanguage = lang;
    
    // Update all elements with data-key attributes
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // Update active language button
    document.querySelectorAll('.language-switcher .btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`.language-switcher .btn[onclick="changeLanguage('${lang}')"]`).classList.add('active');
}

// Initialize with German
document.addEventListener('DOMContentLoaded', function() {
    changeLanguage('de');
});
