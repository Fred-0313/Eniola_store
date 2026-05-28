// ========== Variables globales ==========
let selectedSize = 'L';
let selectedColor = 'noir';
let quantity = 1;

// ========== Galerie d'images ==========
const thumbnails = document.querySelectorAll('.thumbnail');
const mainImage = document.getElementById('mainImage');

thumbnails.forEach(thumb => {
    thumb.addEventListener('click', function() {
        // Retirer la classe active de toutes les miniatures
        thumbnails.forEach(t => t.classList.remove('active'));
        
        // Ajouter la classe active à la miniature cliquée
        this.classList.add('active');
        
        // Changer l'image principale
        mainImage.src = this.src.replace('w=200', 'w=800');
        
        // Animation de transition
        mainImage.style.opacity = '0';
        setTimeout(() => {
            mainImage.style.opacity = '1';
        }, 100);
    });
});

// ========== Zoom de l'image ==========
const zoomBtn = document.getElementById('zoomBtn');
const zoomModal = document.getElementById('zoomModal');
const zoomedImage = document.getElementById('zoomedImage');
const closeModal = document.querySelector('.close-modal');

zoomBtn.addEventListener('click', () => {
    zoomedImage.src = mainImage.src;
    zoomModal.classList.add('active');
});

closeModal.addEventListener('click', () => {
    zoomModal.classList.remove('active');
});

zoomModal.addEventListener('click', (e) => {
    if (e.target === zoomModal) {
        zoomModal.classList.remove('active');
    }
});

// ========== Bouton Favoris ==========
const favoriteBtn = document.getElementById('favoriteBtn');
favoriteBtn.addEventListener('click', function() {
    this.classList.toggle('active');
    const icon = this.querySelector('i');
    
    if (this.classList.contains('active')) {
        icon.classList.remove('far');
        icon.classList.add('fas');
        showNotification('Ajouté aux favoris ❤️');
    } else {
        icon.classList.remove('fas');
        icon.classList.add('far');
        showNotification('Retiré des favoris');
    }
});

// ========== Sélection de taille ==========
const sizeBtns = document.querySelectorAll('.size-btn');
sizeBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        if (!this.disabled) {
            sizeBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            selectedSize = this.dataset.size;
        }
    });
});

// ========== Sélection de couleur ==========
const colorBtns = document.querySelectorAll('.color-btn');
const selectedColorName = document.getElementById('selectedColorName');

colorBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        colorBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        selectedColor = this.dataset.color;
        
        // Mettre à jour le nom de la couleur affichée
        selectedColorName.textContent = selectedColor.charAt(0).toUpperCase() + selectedColor.slice(1);
    });
});

// ========== Gestion de la quantité ==========
const decreaseBtn = document.getElementById('decreaseQty');
const increaseBtn = document.getElementById('increaseQty');
const quantityInput = document.getElementById('quantity');

decreaseBtn.addEventListener('click', () => {
    if (quantity > 1) {
        quantity--;
        quantityInput.value = quantity;
    }
});

increaseBtn.addEventListener('click', () => {
    if (quantity < 10) {
        quantity++;
        quantityInput.value = quantity;
    }
});

quantityInput.addEventListener('change', function() {
    let value = parseInt(this.value);
    if (isNaN(value) || value < 1) {
        value = 1;
    } else if (value > 10) {
        value = 10;
    }
    quantity = value;
    this.value = value;
});

// ========== Ajouter au panier ==========
const addToCartBtn = document.getElementById('addToCartBtn');
addToCartBtn.addEventListener('click', function() {
    // Animation du bouton
    const originalText = this.innerHTML;
    this.innerHTML = '<i class="fas fa-check"></i> Ajouté au panier !';
    this.style.background = 'var(--success)';
    
    // Mettre à jour le compteur de panier
    let cartCount = parseInt(localStorage.getItem('cartCount') || '0');
    cartCount += quantity;
    localStorage.setItem('cartCount', cartCount);
    document.querySelector('.cart-count').textContent = cartCount;
    
    // Animation du panier
    const cartIcon = document.querySelector('.cart-btn');
    cartIcon.style.transform = 'scale(1.3)';
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1)';
    }, 300);
    
    // Sauvegarder l'article dans le panier (localStorage)
    saveToCart();
    
    // Notification
    showNotification(`${quantity} article(s) ajouté(s) au panier !`);
    
    // Réinitialiser le bouton
    setTimeout(() => {
        this.innerHTML = originalText;
        this.style.background = '';
    }, 2000);
});

// ========== Acheter maintenant ==========
const buyNowBtn = document.getElementById('buyNowBtn');
buyNowBtn.addEventListener('click', () => {
    // Ajouter au panier et rediriger vers la page de paiement
    saveToCart();
    
    let cartCount = parseInt(localStorage.getItem('cartCount') || '0');
    cartCount += quantity;
    localStorage.setItem('cartCount', cartCount);
    
    showNotification('Redirection vers le paiement...');
    setTimeout(() => {
        window.location.href = 'checkout.html';
    }, 1000);
});

// ========== Sauvegarder dans le panier ==========
function saveToCart() {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    const product = {
        id: 1, // À remplacer par l'ID réel du produit
        name: document.getElementById('productTitle').textContent,
        price: parseFloat(document.getElementById('currentPrice').textContent.replace(/[^0-9]/g, '')),
        size: selectedSize,
        color: selectedColor,
        quantity: quantity,
        image: mainImage.src
    };
    
    // Vérifier si le produit existe déjà avec les mêmes options
    const existingIndex = cart.findIndex(item => 
        item.id === product.id && 
        item.size === product.size && 
        item.color === product.color
    );
    
    if (existingIndex !== -1) {
        cart[existingIndex].quantity += quantity;
    } else {
        cart.push(product);
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
}

// ========== Onglets ==========
const tabHeaders = document.querySelectorAll('.tab-header');
const tabPanes = document.querySelectorAll('.tab-pane');

tabHeaders.forEach(header => {
    header.addEventListener('click', function() {
        const tabId = this.dataset.tab;
        
        // Retirer les classes active
        tabHeaders.forEach(h => h.classList.remove('active'));
        tabPanes.forEach(p => p.classList.remove('active'));
        
        // Ajouter la classe active
        this.classList.add('active');
        document.getElementById(tabId).classList.add('active');
    });
});

// ========== Produits similaires ==========
const relatedProducts = [
    {
        id: 2,
        name: 'Chemise Homme',
        price: 9600,
        image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500',
        badge: 'Nouveau'
    },
    {
        id: 3,
        name: 'Pantalon Chic',
        price: 12000,
        image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500',
        badge: 'Populaire'
    },
    {
        id: 4,
        name: 'Blouse Femme',
        price: 8500,
        image: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=500',
        badge: 'À venir'
    },
    {
        id: 5,
        name: 'T-shirt Sport',
        price: 5000,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
        badge: 'Nouveau'
    }
];

function displayRelatedProducts() {
    const relatedProductsGrid = document.getElementById('relatedProducts');
    
    relatedProductsGrid.innerHTML = relatedProducts.map(product => `
        <div class="product-card">
            <div class="product-badge">${product.badge}</div>
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-overlay">
                    <button class="btn-icon">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button class="btn-icon">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-price">${product.price.toLocaleString()} FCFA</div>
                <button class="btn btn-secondary btn-add-cart">Ajouter au panier</button>
            </div>
        </div>
    `).join('');
    
    // Attacher les événements aux nouveaux boutons
    attachRelatedProductEvents();
}

function attachRelatedProductEvents() {
    document.querySelectorAll('.btn-add-cart').forEach(btn => {
        btn.addEventListener('click', function() {
            this.textContent = 'Ajouté ✓';
            this.style.background = 'var(--success)';
            
            let cartCount = parseInt(localStorage.getItem('cartCount') || '0');
            cartCount++;
            localStorage.setItem('cartCount', cartCount);
            document.querySelector('.cart-count').textContent = cartCount;
            
            const cartIcon = document.querySelector('.cart-btn');
            cartIcon.style.transform = 'scale(1.2)';
            setTimeout(() => {
                cartIcon.style.transform = 'scale(1)';
            }, 300);
            
            setTimeout(() => {
                this.textContent = 'Ajouter au panier';
                this.style.background = '';
            }, 2000);
            
            showNotification('Produit ajouté au panier !');
        });
    });
}

// ========== Notification ==========
function showNotification(message) {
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
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// ========== Animation des barres de notation ==========
function animateRatingBars() {
    const fills = document.querySelectorAll('.rating-bar .fill');
    fills.forEach((fill, index) => {
        setTimeout(() => {
            fill.style.width = fill.style.width;
        }, index * 100);
    });
}

// ========== Partage social ==========
document.querySelectorAll('.share-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const platform = this.querySelector('i').classList[1].replace('fa-', '');
        showNotification(`Partager sur ${platform.charAt(0).toUpperCase() + platform.slice(1)}`);
    });
});

// ========== Initialisation ==========
document.addEventListener('DOMContentLoaded', () => {
    // Charger le compteur du panier
    const savedCount = localStorage.getItem('cartCount');
    if (savedCount) {
        document.querySelector('.cart-count').textContent = savedCount;
    }
    
    // Afficher les produits similaires
    displayRelatedProducts();
    
    // Animer les barres de notation
    animateRatingBars();
    
    // Transition smooth de l'image principale
    mainImage.style.transition = 'opacity 0.3s ease';
    
    console.log('Page produit chargée ✓');
});

// ========== Gestion de l'URL (paramètres de produit) ==========
// Cette fonction permet de charger un produit spécifique via l'URL
// Exemple: produit-detail.html?id=1
function loadProductFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (productId) {
        // Ici, vous pouvez charger les données du produit depuis une API ou une base de données
        console.log('Chargement du produit ID:', productId);
        
        // Pour l'instant, on utilise des données statiques
        // Plus tard, cela sera remplacé par un appel API
    }
}

loadProductFromURL();