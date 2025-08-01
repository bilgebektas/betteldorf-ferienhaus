// ===== Translation System for BetteldorfFerienhaus =====

const translations = {
    de: {
        // Navigation
        'nav-home': 'Startseite',
        'nav-about': 'Über uns',
        'nav-gallery': 'Galerie',
                // Booking
        'booking-title': 'Book Now',
        'booking-subtitle': 'Send us your non-binding inquiry',
        'booking-checkin': 'Check-in',
        'booking-checkout': 'Check-out',
        'booking-checkin-placeholder': 'Select check-in date',
        'booking-checkout-placeholder': 'Select check-out date',
        'booking-guests': 'Number of Guests',
        
        // Navigation
        'nav-home': 'Home',
        'nav-amenities': 'Amenities',
        'nav-location': 'Lage',
        'nav-contact': 'Kontakt',
        'nav-book': 'Jetzt Buchen',

        // Hero Section
        'hero-title': 'Willkommen im BetteldorfFerienhaus',
        'hero-subtitle': 'Gemütliches Ferienhaus in der wunderschönen Vulkaneifel - Perfekt für Gruppen bis zu 10 Personen',
        'hero-adventure': 'Ideal für Karavaner, Radfahrer, Motorradfahrer und Wanderer',
        'hero-book': 'Jetzt Buchen',
        'hero-gallery': 'Galerie ansehen',

        // About Section
        'about-title': 'Über BetteldorfFerienhaus',
        'about-intro': 'Ein gemütliches Ferienhaus in einem ruhigen Eifeldorf mit großer Grünfläche – ideal zum Entspannen und Abschalten.',
        'about-description': 'Das Haus wurde vollständig saniert, renoviert und liebevoll eingerichtet. Die Unterkunft bietet Platz für bis zu 10 Personen mit einem offenen Wohn- und Küchenbereich mit Schlafmöglichkeiten für 2 Personen, sowie vier separaten Schlafzimmern. Das Haus verfügt über einen Grillplatz vor dem Haus und einen gemütlichen Kamin im Wohnbereich.',
        'about-rooms-title': 'Zimmeraufteilung:',
        'room-double-1': 'Schlafzimmer 1: Doppelbett (2 Personen)',
        'room-double-2': 'Schlafzimmer 2: Doppelbett (2 Personen)',
        'room-twin-1': 'Schlafzimmer 3: Zwei Einzelbetten (2 Personen)',
        'room-twin-2': 'Schlafzimmer 4: Zwei Einzelbetten (2 Personen)',
        'room-living': 'Wohn-/Küchenbereich: Zwei Schlafcouchs (2 Personen)',
        'room-bathroom': 'Badezimmer mit moderner Ausstattung',
        
        // Features
        'feature-capacity': 'Bis zu 10 Personen',
        'feature-kitchen': 'Voll ausgestattete Küche',
        'feature-fireplace': 'Gemütlicher Kamin',
        'feature-bbq': 'Grillplatz',
        'feature-washing': 'Waschmaschine',
        'feature-garden': 'Große Grünfläche',

        // Gallery
        'gallery-title': 'Bildergalerie',
        'gallery-subtitle': 'Entdecken Sie unser gemütliches Ferienhaus',
        'gallery-double-room-1': 'Schlafzimmer 1 - Doppelbett',
        'gallery-double-room-2': 'Schlafzimmer 2 - Doppelbett',
        'gallery-twin-room-1': 'Schlafzimmer 3 - Zwei Einzelbetten',
        'gallery-twin-room-2': 'Schlafzimmer 4 - Zwei Einzelbetten',
        'gallery-living-kitchen': 'Wohn-/Küchenbereich mit Schlafcouchs',
        'gallery-bathroom': 'Badezimmer',
        'gallery-exterior': 'Außenansicht',
        'gallery-balcony': 'Balkon',

        // Amenities
        'amenities-title': 'Ausstattung & Services',
        'amenities-subtitle': 'Alles für Ihren perfekten Aufenthalt',
        
        // Amenity cards
        'amenity-kitchen': 'Offene Küche',
        'amenity-kitchen-desc': 'Vollausgestattet mit Backofen, Herd, Mikrowelle, Spülmaschine',
        'amenity-living': 'Wohnbereich',
        'amenity-living-desc': 'Gemütlicher Wohnbereich mit Kamin und TV',
        'amenity-bedrooms': '5 Schlafbereiche',
        'amenity-bedrooms-desc': '4 Schlafzimmer + Wohnbereich mit Schlafcouchs für bis zu 10 Personen',
        'amenity-fireplace': 'Gemütlicher Kamin',
        'amenity-fireplace-desc': 'Für entspannte Abende (Holz selbst mitbringen)',
        'amenity-grill': 'Grillplatz',
        'amenity-grill-desc': 'Holzkohlegrill vorhanden (Kohle selbst mitbringen)',
        'amenity-laundry': 'Waschmaschine',
        'amenity-laundry-desc': 'Im Keller verfügbar für längere Aufenthalte',
        'amenity-bathroom': 'Modernes Bad',
        'amenity-bathroom-desc': 'Badezimmer mit Dusche und modernen Armaturen',
        'amenity-parking': 'Parkplatz',
        'amenity-parking-desc': 'Kostenlose Parkplätze direkt am Haus',
        'amenity-nature': 'Natur pur',
        'amenity-nature-desc': 'Große Grünfläche und ruhige Lage',
        'amenity-shopping': 'Einkaufsmöglichkeiten',
        'amenity-shopping-desc': 'Hillesheim & Gerolstein in der Nähe',
        'amenity-hiking': 'Wanderwege',
        'amenity-hiking-desc': 'Vulkaneifel mit vielen Wandermöglichkeiten',

        // Location
        'location-title': 'Lage & Umgebung',
        'location-subtitle': 'Mitten in der wunderschönen Vulkaneifel',
        'location-nearby': 'In der Nähe',
        'location-hiking': 'Wanderwege',
        'location-hiking-desc': 'Wunderschöne Vulkaneifel-Wanderwege',

        // Booking
        'booking-title': 'Buchungsanfrage',
        'booking-subtitle': 'Senden Sie uns Ihre unverbindliche Anfrage',
        'booking-checkin': 'Anreise',
        'booking-checkout': 'Abreise',
        'booking-checkin-placeholder': 'Anreisedatum wählen',
        'booking-checkout-placeholder': 'Abreisedatum wählen',
        'booking-guests': 'Anzahl Gäste',
        'guest-select-placeholder': 'Bitte wählen...',
        'guest-1': '1 Person',
        'guest-2': '2 Personen',
        'guest-3': '3 Personen',
        'guest-4': '4 Personen',
        'guest-5': '5 Personen',
        'guest-6': '6 Personen',
        'guest-7': '7 Personen',
        'guest-8': '8 Personen',
        'guest-9': '9 Personen',
        'guest-10': '10 Personen',
        'booking-message': 'Nachricht (optional)',
        'booking-price-overview': 'Preisübersicht:',
        'booking-submit': 'Anfrage Senden',
        
        // Payment
        'payment-title': 'Reservierung Bestätigen',
        'payment-description': 'Um Ihre Reservierung zu bestätigen, ist eine Anzahlung von <strong>50%</strong> des Gesamtbetrags erforderlich.',
        'payment-deposit': 'Anzahlung:',
        'payment-remaining': 'Der Restbetrag wird beim Check-in bezahlt.',
        'payment-bank-info': 'Bankverbindung:',
        'payment-bank-name': 'Bank:',
        'payment-account-holder': 'Kontoinhaber:',
        'payment-reference': 'Verwendungszweck:',
        'payment-confirm': 'Ich akzeptiere die Anzahlung und verpflichte mich, innerhalb von 24 Stunden zu zahlen.',
        
        // Pricing Details
        'pricing-1-2-guests': '1-2 Personen:',
        'pricing-3-4-guests': '3-4 Personen:',
        'pricing-5-6-guests': '5-6 Personen:',
        'pricing-7-8-guests': '7-8 Personen:',
        'pricing-9-10-guests': '9-10 Personen:',
        
        // Browser Language Info
        'browser-lang-title': 'Browser-Sprache für Kalender',
        'browser-lang-desc': 'Wenn der Kalender in der falschen Sprache angezeigt wird, können Sie die Browser-Sprache ändern:',
        'browser-step-1': 'Einstellungen öffnen (⋮ Symbol rechts oben)',
        'browser-step-2': '„Sprachen" suchen und auswählen',
        'browser-step-3': 'Deutsch oder English nach oben verschieben',
        'browser-step-4': 'Browser neu starten',
        'browser-firefox': 'Einstellungen → Allgemein → Sprache → Bevorzugte Sprachen',

        // Pricing
        'pricing-title': 'Preise & Angebote',
        'pricing-subtitle': 'Faire Preise mit attraktiven Rabatten',
        'pricing-base': 'Grundpreis',
        'pricing-base-desc': 'Preis variiert je nach Personenzahl',
        'pricing-additional': 'Zusätzliche Kosten:',
        'pricing-cleaning': 'Reinigung:',
        'pricing-utilities': 'Nebenkosten:',
        'pricing-discounts': 'Rabatte',
        'discount-3nights': 'Ab 3 Nächte: 5% Rabatt',
        'discount-5nights': 'Ab 5 Nächte: 10% Rabatt',
        'discount-early': 'Frühbucher (60 Tage): 10% Rabatt',
        'discount-lastminute': 'Last-Minute (7 Tage): 10% Rabatt',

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
        'contact-send': 'Nachricht senden',

        // Reviews Section - Google Reviews
        'nav-reviews': 'Bewertungen',
        'reviews-title': 'Google Bewertungen',
        'reviews-subtitle': 'Echte Bewertungen unserer Gäste bei Google',
        'google-reviews-count': '(23 Google Bewertungen)',
        'write-google-review': 'Bei Google bewerten',
        'view-all-google-reviews': 'Alle Google Bewertungen ansehen',
        'leave-google-review-title': 'Waren Sie unser Gast?',
        'leave-google-review-subtitle': 'Teilen Sie Ihre Erfahrung mit anderen Reisenden bei Google und helfen Sie uns, noch besser zu werden!',
        'write-review-btn': 'Jetzt bei Google bewerten',
        'view-all-reviews': 'Alle Bewertungen ansehen'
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

        // About Section
        'about-title': 'About BetteldorfFerienhaus',
        'about-intro': 'A cozy holiday home in a quiet Eifel village with large green space – ideal for relaxing and unwinding.',
        'about-description': 'The house has been completely renovated and lovingly furnished. The accommodation offers space for up to 10 people with an open living and kitchen area with sleeping facilities for 2 people, as well as four separate bedrooms. The house has a BBQ area in front of the house and a cozy fireplace in the living area.',
        'about-rooms-title': 'Room Layout:',
        'room-double-1': 'Bedroom 1: Double bed (2 people)',
        'room-double-2': 'Bedroom 2: Double bed (2 people)',
        'room-twin-1': 'Bedroom 3: Two single beds (2 people)',
        'room-twin-2': 'Bedroom 4: Two single beds (2 people)',
        'room-living': 'Living/Kitchen area: Two sofa beds (2 people)',
        'room-bathroom': 'Bathroom with modern fixtures',
        
        // Features
        'feature-capacity': 'Up to 10 people',
        'feature-kitchen': 'Fully equipped kitchen',
        'feature-fireplace': 'Cozy fireplace',
        'feature-bbq': 'BBQ area',
        'feature-washing': 'Washing machine',
        'feature-garden': 'Large green area',

        // Gallery
        'gallery-title': 'Photo Gallery',
        'gallery-subtitle': 'Discover our cozy holiday home',
        'gallery-double-room-1': 'Bedroom 1 - Double bed',
        'gallery-double-room-2': 'Bedroom 2 - Double bed',
        'gallery-twin-room-1': 'Bedroom 3 - Two single beds',
        'gallery-twin-room-2': 'Bedroom 4 - Two single beds',
        'gallery-living-kitchen': 'Living/Kitchen area with sofa beds',
        'gallery-bathroom': 'Bathroom',
        'gallery-exterior': 'Exterior view',
        'gallery-balcony': 'Balcony',

        // Amenities
        'amenities-title': 'Amenities & Services',
        'amenities-subtitle': 'Everything for your perfect stay',
        
        // Amenity cards
        'amenity-kitchen': 'Open Kitchen',
        'amenity-kitchen-desc': 'Fully equipped with oven, stove, microwave, dishwasher',
        'amenity-living': 'Living Area',
        'amenity-living-desc': 'Cozy living area with fireplace and TV',
        'amenity-bedrooms': '5 Sleeping Areas',
        'amenity-bedrooms-desc': '4 bedrooms + living area with sofa beds for up to 10 people',
        'amenity-fireplace': 'Cozy Fireplace',
        'amenity-fireplace-desc': 'For relaxing evenings (bring your own wood)',
        'amenity-grill': 'BBQ Area',
        'amenity-grill-desc': 'Charcoal grill available (bring your own charcoal)',
        'amenity-laundry': 'Washing Machine',
        'amenity-laundry-desc': 'Available in basement for longer stays',
        'amenity-bathroom': 'Modern Bathroom',
        'amenity-bathroom-desc': 'Bathroom with shower and modern fixtures',
        'amenity-parking': 'Parking',
        'amenity-parking-desc': 'Free parking directly at the house',
        'amenity-nature': 'Pure Nature',
        'amenity-nature-desc': 'Large green area and quiet location',
        'amenity-shopping': 'Shopping',
        'amenity-shopping-desc': 'Hillesheim & Gerolstein nearby',
        'amenity-hiking': 'Hiking Trails',
        'amenity-hiking-desc': 'Volcanic Eifel with many hiking opportunities',

        // Location
        'location-title': 'Location & Surroundings',
        'location-subtitle': 'In the heart of the beautiful Volcanic Eifel',
        'location-nearby': 'Nearby',
        'location-hiking': 'Hiking Trails',
        'location-hiking-desc': 'Beautiful Volcanic Eifel hiking trails',

        // Booking
        'booking-title': 'Booking Request',
        'booking-subtitle': 'Send us your non-binding inquiry',
        'booking-checkin': 'Check-in',
        'booking-checkout': 'Check-out',
        'booking-guests': 'Number of Guests',
        'guest-select-placeholder': 'Please select...',
        'guest-1': '1 Person',
        'guest-2': '2 Persons',
        'guest-3': '3 Persons',
        'guest-4': '4 Persons',
        'guest-5': '5 Persons',
        'guest-6': '6 Persons',
        'guest-7': '7 Persons',
        'guest-8': '8 Persons',
        'guest-9': '9 Persons',
        'guest-10': '10 Persons',
        'booking-message': 'Message (optional)',
        'booking-price-overview': 'Price Overview:',
        'booking-submit': 'Send Inquiry',
        
        // Payment
        'payment-title': 'Complete Reservation',
        'payment-description': 'To complete your reservation, a deposit of <strong>50%</strong> of the total amount is required.',
        'payment-deposit': 'Deposit Amount:',
        'payment-remaining': 'Remaining amount will be paid upon check-in.',
        'payment-bank-info': 'Bank Details:',
        'payment-bank-name': 'Bank:',
        'payment-account-holder': 'Account Holder:',
        'payment-reference': 'Reference:',
        'payment-confirm': 'I accept the deposit payment and commit to pay within 24 hours.',
        
        // Pricing Details
        'pricing-1-2-guests': '1-2 Guests:',
        'pricing-3-4-guests': '3-4 Guests:',
        'pricing-5-6-guests': '5-6 Guests:',
        'pricing-7-8-guests': '7-8 Guests:',
        'pricing-9-10-guests': '9-10 Guests:',
        
        // Browser Language Info
        'browser-lang-title': 'Browser Language for Calendar',
        'browser-lang-desc': 'If the calendar is displayed in the wrong language, you can change your browser language:',
        'browser-step-1': 'Open Settings (⋮ icon in top right)',
        'browser-step-2': 'Search for "Languages" and select it',
        'browser-step-3': 'Move German or English to the top',
        'browser-step-4': 'Restart your browser',
        'browser-firefox': 'Settings → General → Language → Preferred Languages',

        // Pricing
        'pricing-title': 'Prices & Offers',
        'pricing-subtitle': 'Fair prices with attractive discounts',
        'pricing-base': 'Base Price',
        'pricing-base-desc': 'Price varies by group size',
        'pricing-additional': 'Additional Costs:',
        'pricing-cleaning': 'Cleaning:',
        'pricing-utilities': 'Utilities:',
        'pricing-discounts': 'Discounts',
        'discount-3nights': '3+ nights: 5% discount',
        'discount-5nights': '5+ nights: 10% discount',
        'discount-early': 'Early booking (60 days): 10% discount',
        'discount-lastminute': 'Last-minute (7 days): 10% discount',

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
        'contact-send': 'Send message',

        // Reviews Section - Google Reviews
        'nav-reviews': 'Reviews',
        'reviews-title': 'Google Reviews',
        'reviews-subtitle': 'Real reviews from our guests on Google',
        'google-reviews-count': '(23 Google Reviews)',
        'write-google-review': 'Write Google Review',
        'view-all-google-reviews': 'View All Google Reviews',
        'leave-google-review-title': 'Have you been our guest?',
        'leave-google-review-subtitle': 'Share your experience with other travelers on Google and help us get even better!',
        'write-review-btn': 'Write Google Review Now',
        'view-all-reviews': 'View All Reviews'
    }
};

// Current language
let currentLanguage = 'en';

// Language switching function
function changeLanguage(lang) {
    currentLanguage = lang;
    window.currentLanguage = lang;  // Update global variable
    
    // Update all elements with data-key attributes
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // Update elements with data-key-placeholder attributes
    document.querySelectorAll('[data-key-placeholder]').forEach(element => {
        const key = element.getAttribute('data-key-placeholder');
        if (translations[lang] && translations[lang][key]) {
            element.setAttribute('placeholder', translations[lang][key]);
        }
    });
    
    // Update date picker language
    if (typeof updateDatePickerLanguage === 'function') {
        updateDatePickerLanguage(lang);
    }
    
    // Update HTML lang attribute
    document.documentElement.setAttribute('lang', lang);
    
    // Update active language button
    document.querySelectorAll('.language-switcher .btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`.language-switcher .btn[onclick="changeLanguage('${lang}')"]`).classList.add('active');
}

// Initialize with English
document.addEventListener('DOMContentLoaded', function() {
    changeLanguage('en');
});
