// ===== BetteldorfFerienhaus JavaScript ===== //

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== REVIEWS SECTION FUNCTIONALITY ===== //
    
    // Interactive Star Rating System
    const ratingInputs = document.querySelectorAll('.rating-input');
    
    ratingInputs.forEach(ratingInput => {
        const stars = ratingInput.querySelectorAll('i');
        let currentRating = 0;
        
        stars.forEach((star, index) => {
            // Mouse hover effect
            star.addEventListener('mouseenter', () => {
                highlightStars(stars, index + 1);
            });
            
            // Click to set rating
            star.addEventListener('click', () => {
                currentRating = index + 1;
                ratingInput.setAttribute('data-rating', currentRating);
                setStars(stars, currentRating);
            });
        });
        
        // Mouse leave - return to current rating
        ratingInput.addEventListener('mouseleave', () => {
            setStars(stars, currentRating);
        });
    });
    
    // Helper function to highlight stars on hover
    function highlightStars(stars, rating) {
        stars.forEach((star, index) => {
            if (index < rating) {
                star.classList.remove('far');
                star.classList.add('fas');
                star.style.color = '#ffc107';
            } else {
                star.classList.remove('fas');
                star.classList.add('far');
                star.style.color = '#ddd';
            }
        });
    }
    
    // Helper function to set permanent star rating
    function setStars(stars, rating) {
        stars.forEach((star, index) => {
            if (index < rating) {
                star.classList.remove('far');
                star.classList.add('fas');
                star.classList.add('active');
                star.style.color = '#ffc107';
            } else {
                star.classList.remove('fas', 'active');
                star.classList.add('far');
                star.style.color = '#ddd';
            }
        });
    }
    
    // Review Form Submission
    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
        reviewForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('reviewerName').value,
                stayDate: document.getElementById('stayDate').value,
                overallRating: document.querySelector('.rating-input').getAttribute('data-rating'),
                cleanlinessRating: document.getElementById('cleanlinessRating').value,
                locationRating: document.getElementById('locationRating').value,
                serviceRating: document.getElementById('serviceRating').value,
                reviewText: document.getElementById('reviewText').value,
                confirmed: document.getElementById('reviewConfirm').checked
            };
            
            // Validate overall rating
            if (!formData.overallRating || formData.overallRating === '0') {
                showAlert('Bitte geben Sie eine Gesamtbewertung ab!', 'warning');
                return;
            }
            
            // Show loading state
            const submitBtn = reviewForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Wird gesendet...';
            submitBtn.disabled = true;
            
            // Simulate form submission (in a real app, this would send to server)
            setTimeout(() => {
                // Reset form
                reviewForm.reset();
                document.querySelector('.rating-input').setAttribute('data-rating', '0');
                const stars = document.querySelectorAll('.rating-input i');
                setStars(stars, 0);
                
                // Reset button
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
                
                // Show success message
                showAlert('Vielen Dank für Ihre Bewertung! Sie wird nach Prüfung veröffentlicht.', 'success');
                
                // Scroll to reviews section
                document.getElementById('reviews').scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
                
            }, 2000);
        });
    }
    
    // ===== UTILITY FUNCTIONS ===== //
    
    // Show alert messages
    function showAlert(message, type = 'info') {
        // Remove existing alerts
        const existingAlert = document.querySelector('.custom-alert');
        if (existingAlert) {
            existingAlert.remove();
        }
        
        // Create alert element
        const alert = document.createElement('div');
        alert.className = `alert alert-${type} custom-alert position-fixed`;
        alert.style.cssText = `
            top: 20px;
            right: 20px;
            z-index: 9999;
            min-width: 300px;
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            animation: slideInRight 0.5s ease;
        `;
        
        alert.innerHTML = `
            <div class="d-flex align-items-center">
                <i class="fas fa-${getAlertIcon(type)} me-2"></i>
                <span>${message}</span>
                <button type="button" class="btn-close ms-auto" aria-label="Close"></button>
            </div>
        `;
        
        // Add to page
        document.body.appendChild(alert);
        
        // Add close functionality
        alert.querySelector('.btn-close').addEventListener('click', () => {
            alert.style.animation = 'slideOutRight 0.5s ease';
            setTimeout(() => alert.remove(), 500);
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (alert.parentNode) {
                alert.style.animation = 'slideOutRight 0.5s ease';
                setTimeout(() => alert.remove(), 500);
            }
        }, 5000);
    }
    
    // Get appropriate icon for alert type
    function getAlertIcon(type) {
        switch(type) {
            case 'success': return 'check-circle';
            case 'warning': return 'exclamation-triangle';
            case 'danger': return 'exclamation-circle';
            default: return 'info-circle';
        }
    }
    
    // ===== SMOOTH SCROLLING FOR NAVIGATION ===== //
    
    // Add smooth scrolling to all navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    const navbarToggler = document.querySelector('.navbar-toggler');
                    if (navbarToggler) {
                        navbarToggler.click();
                    }
                }
            }
        });
    });
    
    // ===== REVIEW CARDS ANIMATION ===== //
    
    // Add intersection observer for review cards animation
    const reviewCards = document.querySelectorAll('.review-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, observerOptions);
    
    // Initially hide review cards and observe them
    reviewCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
    
});

// ===== CSS ANIMATIONS ===== //

// Add custom CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .custom-alert {
        border: none !important;
        font-weight: 500;
    }
    
    .alert-success {
        background: linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%) !important;
        color: #155724 !important;
    }
    
    .alert-warning {
        background: linear-gradient(135deg, #fff3cd 0%, #ffeaa7 100%) !important;
        color: #856404 !important;
    }
    
    .alert-danger {
        background: linear-gradient(135deg, #f8d7da 0%, #f5c6cb 100%) !important;
        color: #721c24 !important;
    }
    
    .alert-info {
        background: linear-gradient(135deg, #d1ecf1 0%, #bee5eb 100%) !important;
        color: #0c5460 !important;
    }
`;

document.head.appendChild(style);
