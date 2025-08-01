// ===== BetteldorfFerienhaus Main JavaScript =====

// Global Variables  
window.currentLanguage = window.currentLanguage || 'en';  // Use existing or default

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeComponents();
    
    // Initialize smooth scrolling
    initializeSmoothScrolling();
    
    // Initialize forms
    initializeForms();
    
    // Initialize gallery
    initializeGallery();
    
    // Initialize back to top button
    initializeBackToTop();
    
    // Initialize navbar scroll effect
    initializeNavbarScroll();
    
    // Initialize animations
    initializeAnimations();
    
    // Initialize modern date pickers
    initializeDatePickers();
    
    // Check browser language and show info if needed
    checkBrowserLanguage();
});

// ===== COMPONENT INITIALIZATION =====
function initializeComponents() {
    console.log('Initializing BetteldorfFerienhaus website...');
    
    // Guest selection change
    const guestSelect = document.getElementById('guests');
    if (guestSelect) {
        guestSelect.addEventListener('change', calculatePrice);
    }
}

// ===== SMOOTH SCROLLING =====
function initializeSmoothScrolling() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                    bsCollapse.hide();
                }
            }
        });
    });
}

// ===== NAVBAR SCROLL EFFECT =====
function initializeNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.backgroundColor = 'rgba(249, 249, 247, 0.98)';  // Light warm background for readability
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.backgroundColor = '';
            navbar.style.backdropFilter = '';
        }
    });
}

// ===== BACK TO TOP BUTTON =====
function initializeBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.style.display = 'block';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });
    
    backToTopBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== GALLERY FUNCTIONALITY =====
function initializeGallery() {
    console.log('Initializing gallery...');
    const galleryItems = document.querySelectorAll('.gallery-item');
    console.log('Found gallery items:', galleryItems.length);
    
    if (galleryItems.length === 0) {
        console.error('No gallery items found!');
        return;
    }
    
    // Collect all gallery images
    window.galleryImages = Array.from(galleryItems).map(item => {
        const img = item.querySelector('img');
        return {
            src: img ? img.src : '',
            alt: img ? img.alt : ''
        };
    });
    
    console.log('Gallery images collected:', window.galleryImages.length);
    
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Gallery item clicked, index:', index);
            openLightboxByIndex(index);
        });
        
        // Add cursor pointer for better UX
        item.style.cursor = 'pointer';
    });
    
    // Initialize lightbox controls
    initializeLightboxControls();
    
    // Make function globally available
    window.openLightboxByIndex = openLightboxByIndex;
    
    console.log('Gallery initialization completed');
}

function initializeLightboxControls() {
    console.log('Initializing lightbox controls');
    
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    
    if (!lightbox || !lightboxClose) {
        console.error('Lightbox elements not found in DOM');
        return;
    }
    
    // Close lightbox
    lightboxClose.addEventListener('click', closeLightbox);
    
    // Close on backdrop click
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Previous image
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', showPreviousImage);
    }
    
    // Next image
    if (lightboxNext) {
        lightboxNext.addEventListener('click', showNextImage);
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (lightbox.classList.contains('active')) {
            switch(e.key) {
                case 'Escape':
                    closeLightbox();
                    break;
                case 'ArrowLeft':
                    showPreviousImage();
                    break;
                case 'ArrowRight':
                    showNextImage();
                    break;
            }
        }
    });
    
    console.log('Lightbox controls initialized successfully');
}

let currentImageIndex = 0;

function openLightboxByIndex(imageIndex) {
    console.log('Opening lightbox for image index:', imageIndex);
    
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    
    console.log('Lightbox element:', lightbox);
    console.log('Gallery images:', window.galleryImages);
    
    if (!lightbox || !lightboxImage || !window.galleryImages) {
        console.error('Lightbox elements not found or gallery images not initialized');
        return;
    }
    
    currentImageIndex = imageIndex;
    const imageData = window.galleryImages[currentImageIndex];
    
    if (!imageData) {
        console.error('Image data not found for index:', imageIndex);
        return;
    }
    
    lightboxImage.src = imageData.src;
    lightboxImage.alt = imageData.alt;
    
    // Show/hide navigation buttons
    if (lightboxPrev) lightboxPrev.style.display = currentImageIndex > 0 ? 'flex' : 'none';
    if (lightboxNext) lightboxNext.style.display = currentImageIndex < window.galleryImages.length - 1 ? 'flex' : 'none';
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent body scrolling
    
    console.log('Lightbox opened successfully');
}

function closeLightbox() {
    console.log('Closing lightbox');
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = ''; // Restore body scrolling
        console.log('Lightbox closed successfully');
    } else {
        console.error('Lightbox element not found when trying to close');
    }
}

function showPreviousImage() {
    if (currentImageIndex > 0) {
        openLightboxByIndex(currentImageIndex - 1);
    }
}

function showNextImage() {
    if (currentImageIndex < window.galleryImages.length - 1) {
        openLightboxByIndex(currentImageIndex + 1);
    }
}

// ===== FORM HANDLING =====
function initializeForms() {
    // Booking form
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleBookingSubmit);
    }
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
}

// ===== BOOKING FORM HANDLER =====
function handleBookingSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const bookingData = {
        checkin: formData.get('checkin') || document.getElementById('checkin').value,
        checkout: formData.get('checkout') || document.getElementById('checkout').value,
        guests: formData.get('guests') || document.getElementById('guests').value,
        email: formData.get('email') || document.getElementById('email').value,
        message: formData.get('message') || document.getElementById('message').value
    };
    
    // Validate form
    if (!validateBookingForm(bookingData)) {
        return;
    }
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Wird gesendet...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Show success message
        showAlert('success', currentLanguage === 'de' 
            ? 'Ihre Buchungsanfrage wurde erfolgreich gesendet! Wir melden uns bald bei Ihnen.'
            : 'Your booking request has been sent successfully! We will contact you soon.');
        
        // Reset form
        e.target.reset();
        document.getElementById('priceCalculation').style.display = 'none';
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Send email (in real implementation, this would be handled by backend)
        sendBookingEmail(bookingData);
        
    }, 2000);
}

// ===== CONTACT FORM HANDLER =====
function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const contactData = {
        name: formData.get('name') || document.getElementById('contactName').value,
        email: formData.get('email') || document.getElementById('contactEmail').value,
        subject: formData.get('subject') || document.getElementById('contactSubject').value,
        message: formData.get('message') || document.getElementById('contactMessage').value
    };
    
    // Validate form
    if (!validateContactForm(contactData)) {
        return;
    }
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Wird gesendet...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Show success message
        showAlert('success', currentLanguage === 'de' 
            ? 'Ihre Nachricht wurde erfolgreich gesendet! Wir melden uns bald bei Ihnen.'
            : 'Your message has been sent successfully! We will contact you soon.');
        
        // Reset form
        e.target.reset();
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Send email (in real implementation, this would send an email via backend API)
        sendContactEmail(contactData);
        
    }, 2000);
}

// ===== FORM VALIDATION =====
function validateBookingForm(data) {
    const errors = [];
    
    if (!data.checkin) {
        errors.push(currentLanguage === 'de' ? 'Anreisedatum ist erforderlich' : 'Check-in date is required');
    }
    
    if (!data.checkout) {
        errors.push(currentLanguage === 'de' ? 'Abreisedatum ist erforderlich' : 'Check-out date is required');
    }
    
    if (data.checkin && data.checkout && new Date(data.checkin) >= new Date(data.checkout)) {
        errors.push(currentLanguage === 'de' ? 'Abreisedatum muss nach dem Anreisedatum liegen' : 'Check-out date must be after check-in date');
    }
    
    if (!data.guests) {
        errors.push(currentLanguage === 'de' ? 'Anzahl der Gäste ist erforderlich' : 'Number of guests is required');
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        errors.push(currentLanguage === 'de' ? 'Gültige E-Mail-Adresse ist erforderlich' : 'Valid email address is required');
    }
    
    if (errors.length > 0) {
        showAlert('danger', errors.join('<br>'));
        return false;
    }
    
    return true;
}

function validateContactForm(data) {
    const errors = [];
    
    if (!data.name || data.name.trim().length < 2) {
        errors.push(currentLanguage === 'de' ? 'Name ist erforderlich' : 'Name is required');
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        errors.push(currentLanguage === 'de' ? 'Gültige E-Mail-Adresse ist erforderlich' : 'Valid email address is required');
    }
    
    if (!data.subject || data.subject.trim().length < 3) {
        errors.push(currentLanguage === 'de' ? 'Betreff ist erforderlich' : 'Subject is required');
    }
    
    if (!data.message || data.message.trim().length < 10) {
        errors.push(currentLanguage === 'de' ? 'Nachricht muss mindestens 10 Zeichen lang sein' : 'Message must be at least 10 characters long');
    }
    
    if (errors.length > 0) {
        showAlert('danger', errors.join('<br>'));
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ===== PRICE CALCULATION =====
function calculatePrice() {
    const checkin = document.getElementById('checkin').value;
    const checkout = document.getElementById('checkout').value;
    const guests = parseInt(document.getElementById('guests').value);
    
    if (!checkin || !checkout || !guests) {
        document.getElementById('priceCalculation').style.display = 'none';
        return;
    }
    
    const checkinDate = new Date(checkin);
    const checkoutDate = new Date(checkout);
    const nights = Math.ceil((checkoutDate - checkinDate) / (1000 * 60 * 60 * 24));
    
    if (nights <= 0) {
        document.getElementById('priceCalculation').style.display = 'none';
        return;
    }
    
    // Base price calculation (example pricing)
    let basePrice = 80; // Base price per night
    if (guests <= 2) basePrice = 80;
    else if (guests <= 4) basePrice = 100;
    else if (guests <= 6) basePrice = 120;
    else if (guests <= 8) basePrice = 140;
    else basePrice = 160; // Up to 10 guests
    
    let totalPrice = basePrice * nights;
    
    // Apply discounts
    let discount = 0;
    let discountText = '';
    
    // Days until check-in for early booking discount
    const daysUntilCheckin = Math.ceil((checkinDate - new Date()) / (1000 * 60 * 60 * 24));
    
    if (daysUntilCheckin >= 60) {
        discount = 0.10; // 10% early booking
        discountText = currentLanguage === 'de' ? 'Frühbucher-Rabatt (10%)' : 'Early booking discount (10%)';
    } else if (daysUntilCheckin <= 7) {
        discount = 0.10; // 10% last minute
        discountText = currentLanguage === 'de' ? 'Last-Minute-Rabatt (10%)' : 'Last-minute discount (10%)';
    } else if (nights >= 5) {
        discount = 0.10; // 10% for 5+ nights
        discountText = currentLanguage === 'de' ? 'Langzeit-Rabatt (10%)' : 'Long stay discount (10%)';
    } else if (nights >= 3) {
        discount = 0.05; // 5% for 3+ nights
        discountText = currentLanguage === 'de' ? 'Langzeit-Rabatt (5%)' : 'Long stay discount (5%)';
    }
    
    const discountAmount = totalPrice * discount;
    const subtotal = totalPrice - discountAmount;
    const cleaningFee = 60;
    const utilitiesFee = 30;
    const finalTotal = subtotal + cleaningFee + utilitiesFee;
    
    // Display price calculation
    const priceDetails = document.getElementById('priceDetails');
    const currency = '€';
    
    let priceHTML = `
        <div class="row text-start">
            <div class="col-8">${nights} ${currentLanguage === 'de' ? 'Nächte à' : 'nights at'} ${basePrice}${currency}:</div>
            <div class="col-4 text-end">${totalPrice}${currency}</div>
        </div>
    `;
    
    if (discount > 0) {
        priceHTML += `
            <div class="row text-start text-success">
                <div class="col-8">${discountText}:</div>
                <div class="col-4 text-end">-${discountAmount.toFixed(2)}${currency}</div>
            </div>
        `;
    }
    
    priceHTML += `
        <div class="row text-start">
            <div class="col-8">${currentLanguage === 'de' ? 'Reinigungsgebühr' : 'Cleaning fee'}:</div>
            <div class="col-4 text-end">${cleaningFee}${currency}</div>
        </div>
        <div class="row text-start">
            <div class="col-8">${currentLanguage === 'de' ? 'Nebenkosten' : 'Utilities'}:</div>
            <div class="col-4 text-end">${utilitiesFee}${currency}</div>
        </div>
        <hr>
        <div class="row text-start fw-bold">
            <div class="col-8">${currentLanguage === 'de' ? 'Gesamtpreis' : 'Total price'}:</div>
            <div class="col-4 text-end">${finalTotal.toFixed(2)}${currency}</div>
        </div>
    `;
    
    priceDetails.innerHTML = priceHTML;
    document.getElementById('priceCalculation').style.display = 'block';
    
    // Show payment section and calculate deposit
    showPaymentSection(finalTotal);
}

// ===== PAYMENT SECTION =====
function showPaymentSection(totalAmount) {
    const paymentSection = document.getElementById('paymentSection');
    const depositAmountEl = document.getElementById('depositAmount');
    const bookingReference = document.getElementById('bookingReference');
    
    // Calculate 50% deposit
    const depositAmount = totalAmount * 0.50;
    
    // Generate booking reference
    const refNumber = 'BF-' + Date.now().toString().slice(-6);
    
    // Update UI
    depositAmountEl.textContent = depositAmount.toFixed(2) + '€';
    bookingReference.textContent = refNumber;
    
    // Show payment section
    paymentSection.style.display = 'block';
    
    // Store values for form submission
    window.bookingTotal = totalAmount;
    window.bookingDeposit = depositAmount;
    window.bookingReference = refNumber;
}

// ===== EMAIL FUNCTIONS (Placeholder for backend integration) =====
function sendBookingEmail(data) {
    // In a real implementation, this would send an email via backend API
    console.log('Booking email would be sent:', data);
    
    // Example: Send to external booking service or email API
    // fetch('/api/send-booking-email', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(data)
    // });
}

function sendContactEmail(data) {
    // In a real implementation, this would send an email via backend API
    console.log('Contact email would be sent:', data);
}

// ===== ALERT SYSTEM =====
function showAlert(type, message) {
    // Remove existing alerts
    const existingAlerts = document.querySelectorAll('.alert-custom');
    existingAlerts.forEach(alert => alert.remove());
    
    // Create new alert
    const alertHTML = `
        <div class="alert alert-${type} alert-custom alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    // Insert alert at top of page
    document.body.insertAdjacentHTML('afterbegin', alertHTML);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        const alert = document.querySelector('.alert-custom');
        if (alert) {
            const bsAlert = new bootstrap.Alert(alert);
            bsAlert.close();
        }
    }, 5000);
}

// ===== ANIMATIONS =====
function initializeAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
    
    // Observe cards
    document.querySelectorAll('.amenity-card, .contact-item, .gallery-item').forEach(card => {
        observer.observe(card);
    });
}

// ===== UTILITY FUNCTIONS =====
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

// ===== MOBILE SPECIFIC OPTIMIZATIONS =====
function isMobile() {
    return window.innerWidth <= 768;
}

// Optimize for mobile devices
if (isMobile()) {
    // Reduce animation complexity on mobile
    document.documentElement.style.setProperty('--transition', 'all 0.2s ease');
}

// ===== ERROR HANDLING =====
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // In production, you might want to send this to an error tracking service
});

// ===== PERFORMANCE OPTIMIZATION =====
// Lazy load images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// ===== ANALYTICS (Placeholder) =====
function trackEvent(eventName, properties = {}) {
    // In a real implementation, this would send data to analytics service
    console.log('Analytics event:', eventName, properties);
    
    // Example: Google Analytics 4
    // gtag('event', eventName, properties);
    
    // Example: Facebook Pixel
    // fbq('track', eventName, properties);
}

// Track important user interactions
document.addEventListener('click', function(e) {
    if (e.target.matches('[data-key="hero-book"], [data-key="nav-book"]')) {
        trackEvent('booking_button_clicked', { location: 'hero_section' });
    }
    
    if (e.target.matches('[data-key="contact-send"]')) {
        trackEvent('contact_form_submitted');
    }
});

console.log('BetteldorfFerienhaus website initialized successfully!');

// ===== LIGHTBOX FUNCTIONALITY =====
(function() {
    // Lightbox HTML'i body'ye ekle
    if (!document.getElementById('customLightbox')) {
        const lightboxDiv = document.createElement('div');
        lightboxDiv.id = 'customLightbox';
        lightboxDiv.className = 'custom-lightbox';
        lightboxDiv.innerHTML = `
            <div class="custom-lightbox-content">
                <img id="customLightboxImg" src="" alt="" />
                <button id="customLightboxClose" class="custom-lightbox-close" aria-label="Kapat"><i class="fas fa-times"></i></button>
            </div>
        `;
        document.body.appendChild(lightboxDiv);
    }

    // CSS ekle - yeni hover overlay sistemi dahil
    if (!document.getElementById('customLightboxStyle')) {
        const style = document.createElement('style');
        style.id = 'customLightboxStyle';
        style.innerHTML = `
        /* Eski gallery overlay'i gizle */
        .gallery-overlay { display: none !important; }
        
        /* Yeni hover sistemi */
        .gallery-item { position: relative; overflow: hidden; cursor: pointer; }
        .gallery-item::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(45, 80, 22, 0.7);
            opacity: 0;
            transition: opacity 0.3s ease;
            z-index: 2;
        }
        .gallery-item::after {
            content: '\\f065';
            font-family: 'Font Awesome 5 Free';
            font-weight: 900;
            position: absolute;
            top: 50%; left: 50%;
            transform: translate(-50%, -50%) scale(0.8);
            color: white;
            font-size: 2.5rem;
            opacity: 0;
            transition: all 0.3s ease;
            z-index: 3;
        }
        .gallery-item:hover::before { opacity: 1; }
        .gallery-item:hover::after { 
            opacity: 1; 
            transform: translate(-50%, -50%) scale(1) rotate(360deg); 
        }
        .gallery-item:hover img { transform: scale(1.05); }
        
        /* Lightbox stilleri */
        .custom-lightbox {
            display: none; position: fixed; z-index: 9999; left: 0; top: 0; width: 100vw; height: 100vh;
            background: rgba(0,0,0,0.92); align-items: center; justify-content: center;
        }
        .custom-lightbox.active { display: flex; }
        .custom-lightbox-content { position: relative; max-width: 90vw; max-height: 90vh; }
        .custom-lightbox-content img { max-width: 90vw; max-height: 90vh; border-radius: 12px; box-shadow: 0 8px 32px 0 rgba(26,46,26,0.25); }
        .custom-lightbox-close {
            position: absolute; top: -30px; right: -30px; background: #2d5016; color: #fff; border: none;
            border-radius: 50%; width: 40px; height: 40px; font-size: 1.5rem; cursor: pointer; display: flex; align-items: center; justify-content: center;
            box-shadow: 0 2px 8px rgba(0,0,0,0.2); transition: background 0.2s;
        }
        .custom-lightbox-close:hover { background: #228b22; }
        @media (max-width: 600px) {
            .custom-lightbox-content img { max-width: 98vw; max-height: 70vh; }
            .custom-lightbox-close { top: 10px; right: 10px; width: 32px; height: 32px; font-size: 1.1rem; }
        }
        `;
        document.head.appendChild(style);
    }

    // Gallery item'lara tıklama olayı ekle
    document.addEventListener('DOMContentLoaded', function() {
        document.querySelectorAll('.gallery-item').forEach(function(item) {
            const img = item.querySelector('img');
            if (img) {
                item.addEventListener('click', function(e) {
                    e.stopPropagation();
                    const lightbox = document.getElementById('customLightbox');
                    const lightboxImg = document.getElementById('customLightboxImg');
                    lightboxImg.src = img.src;
                    lightboxImg.alt = img.alt;
                    lightbox.classList.add('active');
                    document.body.style.overflow = 'hidden';
                });
            }
        });
        
        // Çarpı butonu ile kapatma
        document.getElementById('customLightboxClose').onclick = function(e) {
            e.stopPropagation();
            document.getElementById('customLightbox').classList.remove('active');
            document.body.style.overflow = '';
        };
        
        // Arka plan tıklama ile kapatma
        document.getElementById('customLightbox').onclick = function(e) {
            if (e.target === this) {
                this.classList.remove('active');
                document.body.style.overflow = '';
            }
        };
        
        // ESC ile kapatma
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                document.getElementById('customLightbox').classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
})();

// Initialize date pickers
window.datePickers = {};

function initializeDatePickers() {
    console.log('Initializing Flatpickr date pickers...');
    
    // Flatpickr'ın yüklenip yüklenmediğini kontrol et
    if (typeof flatpickr === 'undefined') {
        console.error('Flatpickr library is not loaded!');
        return;
    }
    
    const currentLang = window.currentLanguage || 'en';
    console.log('Current language:', currentLang);
    
    // Flatpickr konfigürasyonu
    const flatpickrConfig = {
        enableTime: false,
        dateFormat: currentLang === 'de' ? 'd.m.Y' : 'm/d/Y',
        minDate: 'today',
        locale: currentLang === 'de' ? 'de' : 'default',
        onChange: function(selectedDates, dateStr, instance) {
            if (instance.element.id === 'checkin') {
                // Check-out minimum tarihini güncelle
                if (window.checkoutPicker) {
                    const nextDay = new Date(selectedDates[0]);
                    nextDay.setDate(nextDay.getDate() + 1);
                    window.checkoutPicker.set('minDate', nextDay);
                }
            }
            calculatePrice(); // Fiyat hesapla
        },
        onReady: function(selectedDates, dateStr, instance) {
            // Placeholder'ı dile göre güncelle
            const placeholderKey = instance.element.getAttribute('data-key-placeholder');
            if (placeholderKey && window.translations) {
                const placeholder = window.translations[currentLang][placeholderKey];
                if (placeholder) {
                    instance.element.setAttribute('placeholder', placeholder);
                }
            }
        }
    };

    // Check-in date picker
    const checkinPicker = flatpickr('#checkin', {
        ...flatpickrConfig
    });

    // Check-out date picker  
    const checkoutPicker = flatpickr('#checkout', {
        ...flatpickrConfig
    });

    // Global olarak sakla
    window.checkinPicker = checkinPicker;
    window.checkoutPicker = checkoutPicker;
    
    // Icon click event'lerini ekle
    addIconClickEvents();
    
    console.log('Flatpickr date pickers initialized successfully');
}

// Function to update date picker language
function updateDatePickerLanguage(language) {
    console.log('Updating Flatpickr language to:', language);
    
    if (window.checkinPicker && window.checkoutPicker) {
        // Mevcut tarihları koru
        const checkinDate = window.checkinPicker.selectedDates[0];
        const checkoutDate = window.checkoutPicker.selectedDates[0];
        
        // Date picker'ları yeniden oluştur
        window.checkinPicker.destroy();
        window.checkoutPicker.destroy();
        
        // Dil değişkenini güncelle
        window.currentLanguage = language;
        
        setTimeout(() => {
            initializeDatePickers();
            
            // Tarihleri geri yükle
            if (checkinDate) window.checkinPicker.setDate(checkinDate);
            if (checkoutDate) window.checkoutPicker.setDate(checkoutDate);
            
            // Placeholder'ları güncelle
            updatePlaceholders(language);
            
            // Icon event'lerini yeniden ekle
            addIconClickEvents();
        }, 100);
    }
}

// Icon event'lerini yeniden ekle
function addIconClickEvents() {
    console.log('Adding icon click events...');
    
    const checkinWrapper = document.querySelector('#checkin').closest('.date-input-wrapper');
    const checkoutWrapper = document.querySelector('#checkout').closest('.date-input-wrapper');
    
    console.log('Checkin wrapper found:', checkinWrapper);
    console.log('Checkout wrapper found:', checkoutWrapper);
    
    const checkinIcon = checkinWrapper ? checkinWrapper.querySelector('.date-icon') : null;
    const checkoutIcon = checkoutWrapper ? checkoutWrapper.querySelector('.date-icon') : null;
    
    console.log('Checkin icon found:', checkinIcon);
    console.log('Checkout icon found:', checkoutIcon);
    
    if (checkinIcon) {
        // Eski event'leri temizle
        checkinIcon.replaceWith(checkinIcon.cloneNode(true));
        const newCheckinIcon = checkinWrapper.querySelector('.date-icon');
        
        newCheckinIcon.addEventListener('click', function(e) {
            console.log('Checkin icon clicked!');
            e.preventDefault();
            e.stopPropagation();
            if (window.checkinPicker) {
                window.checkinPicker.open();
            } else {
                console.log('Checkin picker not found!');
            }
        });
        console.log('Checkin icon event added');
    }
    
    if (checkoutIcon) {
        // Eski event'leri temizle
        checkoutIcon.replaceWith(checkoutIcon.cloneNode(true));
        const newCheckoutIcon = checkoutWrapper.querySelector('.date-icon');
        
        newCheckoutIcon.addEventListener('click', function(e) {
            console.log('Checkout icon clicked!');
            e.preventDefault();
            e.stopPropagation();
            if (window.checkoutPicker) {
                window.checkoutPicker.open();
            } else {
                console.log('Checkout picker not found!');
            }
        });
        console.log('Checkout icon event added');
    }
}

// Placeholder'ları güncelle
function updatePlaceholders(language) {
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    if (checkinInput && window.translations && window.translations[language]) {
        const checkinPlaceholder = window.translations[language]['booking-checkin-placeholder'];
        if (checkinPlaceholder) {
            checkinInput.setAttribute('placeholder', checkinPlaceholder);
        }
    }
    
    if (checkoutInput && window.translations && window.translations[language]) {
        const checkoutPlaceholder = window.translations[language]['booking-checkout-placeholder'];
        if (checkoutPlaceholder) {
            checkoutInput.setAttribute('placeholder', checkoutPlaceholder);
        }
    }
}

// Make function globally accessible
window.updateDatePickerLanguage = updateDatePickerLanguage;

// Check browser language and show info if needed
function checkBrowserLanguage() {
    const browserLang = navigator.language || navigator.userLanguage;
    const languageInfo = document.getElementById('languageInfo');
    
    // Show info if browser language is Turkish or not EN/DE
    if (languageInfo && (browserLang.startsWith('tr') || (!browserLang.startsWith('en') && !browserLang.startsWith('de')))) {
        languageInfo.style.display = 'block';
        console.log('Browser language detected:', browserLang, '- showing language info');
    }
}

