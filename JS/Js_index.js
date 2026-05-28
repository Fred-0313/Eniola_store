// ========== Variables globales ==========
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slider .slide');
let cartCount = 0;

// ========== Hero Banner Slider ==========
function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) {
            slide.classList.add('active');
        }
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

// Démarrer le slider automatique (change toutes les 4 secondes)
if (slides.length > 0) {
    setInterval(nextSlide, 4000);
}

// ========== Menu Mobile ==========
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// Fermer le menu mobile lors du clic sur un lien
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            navMenu.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
});

// ========== Gestion du Panier ==========
function updateCartCount() {
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
    }
    
    // Sauvegarder dans localStorage
    localStorage.setItem('cartCount', cartCount);
}

// Charger le compte du panier depuis localStorage au chargement
function loadCartCount() {
    const savedCount = localStorage.getItem('cartCount');
    if (savedCount) {
        cartCount = parseInt(savedCount);
        updateCartCount();
    }
}

// Ajouter au panier
const addToCartButtons = document.querySelectorAll('.btn-add-cart');
addToCartButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Animation du bouton
        this.textContent = 'Ajouté ✓';
        this.style.background = 'var(--success)';
        
        // Incrémenter le compteur
        cartCount++;
        updateCartCount();
        
        // Animation du panier
        const cartIcon = document.querySelector('.cart-btn');
        cartIcon.style.transform = 'scale(1.2)';
        setTimeout(() => {
            cartIcon.style.transform = 'scale(1)';
        }, 300);
        
        // Réinitialiser le bouton après 2 secondes
        setTimeout(() => {
            this.textContent = 'Ajouter au panier';
            this.style.background = '';
        }, 2000);
        
        // Afficher une notification (optionnel)
        showNotification('Produit ajouté au panier !');
    });
});

// ========== Notification Toast ==========
function showNotification(message) {
    // Créer l'élément de notification
    const notification = document.createElement('div');
    notification.className = 'toast-notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--success);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Supprimer après 3 secondes
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Ajouter les animations CSS pour les notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========== Boutons Favoris et Aperçu ==========
const iconButtons = document.querySelectorAll('.btn-icon');
iconButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const icon = this.querySelector('i');
        
        if (icon.classList.contains('fa-heart')) {
            // Gestion des favoris
            if (this.classList.contains('favorited')) {
                icon.style.color = '';
                this.classList.remove('favorited');
                showNotification('Retiré des favoris');
            } else {
                icon.style.color = 'var(--danger)';
                this.classList.add('favorited');
                showNotification('Ajouté aux favoris ❤️');
            }
        } else if (icon.classList.contains('fa-eye')) {
            // Aperçu rapide du produit
            showNotification('Aperçu du produit (à implémenter)');
        }
    });
});

// ========== Smooth Scroll ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== Animation au scroll ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observer tous les éléments avec animation
const animatedElements = document.querySelectorAll('.category-card, .product-card, .feature-card');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ========== Initialisation ==========
document.addEventListener('DOMContentLoaded', () => {
    loadCartCount();
    
    // Afficher un message de bienvenue
    console.log('🛍️ Bienvenue sur Eniola Store - Portez la différence');
});

// ========== Gestion du scroll header ==========
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        header.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    }
    
    lastScroll = currentScroll;
});