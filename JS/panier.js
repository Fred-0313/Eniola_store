// ========== Variables globales ==========
let cart = [];
let promoApplied = false;
let promoDiscount = 0;
const shippingFee = 0; // Livraison gratuite
let itemToDelete = null;

// Codes promo valides
const promoCodes = {
    'BIENVENUE10': 1000,
    'PROMO15': 1500,
    'ENIOLA20': 2000
};

// ========== Charger le panier depuis localStorage ==========
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    displayCart();
}

// ========== Sauvegarder le panier dans localStorage ==========
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// ========== Mettre à jour le compteur du panier ==========
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    localStorage.setItem('cartCount', totalItems);
    document.querySelector('.cart-count').textContent = totalItems;
    document.getElementById('cartItemCount').textContent = `${totalItems} article(s)`;
}

// ========== Afficher le panier ==========
function displayCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const cartSummary = document.getElementById('cartSummary');
    const cartActions = document.getElementById('cartActions');
    const recommendedSection = document.getElementById('recommendedSection');

    if (cart.length === 0) {
        // Afficher le panier vide
        emptyCart.style.display = 'block';
        cartItemsContainer.style.display = 'none';
        cartSummary.style.display = 'none';
        cartActions.style.display = 'none';
        recommendedSection.style.display = 'none';
        updateCartCount();
        return;
    }

    // Afficher les articles
    emptyCart.style.display = 'none';
    cartItemsContainer.style.display = 'block';
    cartSummary.style.display = 'block';
    cartActions.style.display = 'flex';
    recommendedSection.style.display = 'block';

    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item" data-index="${index}">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <a href="produit-detail.html?id=${item.id}" class="cart-item-title">${item.name}</a>
                <div class="cart-item-details">
                    ${item.size ? `<div class="item-detail"><strong>Taille:</strong> ${item.size}</div>` : ''}
                    ${item.color ? `<div class="item-detail"><strong>Couleur:</strong> ${item.color}</div>` : ''}
                </div>
                <div class="cart-item-price">${item.price.toLocaleString()} FCFA</div>
            </div>
            <div class="cart-item-actions">
                <button class="remove-item-btn" onclick="confirmRemoveItem(${index})">
                    <i class="fas fa-trash"></i>
                </button>
                <div class="quantity-control">
                    <button class="qty-btn-cart" onclick="updateQuantity(${index}, -1)">-</button>
                    <input type="number" class="qty-input-cart" value="${item.quantity}" readonly>
                    <button class="qty-btn-cart" onclick="updateQuantity(${index}, 1)">+</button>
                </div>
            </div>
        </div>
    `).join('');

    updateSummary();
    displayRecommendedProducts();
}

// ========== Mettre à jour la quantité ==========
function updateQuantity(index, change) {
    if (cart[index]) {
        cart[index].quantity += change;
        
        if (cart[index].quantity < 1) {
            cart[index].quantity = 1;
        } else if (cart[index].quantity > 10) {
            cart[index].quantity = 10;
            showNotification('Quantité maximum atteinte (10)');
        }
        
        saveCart();
        displayCart();
    }
}

// ========== Confirmer la suppression ==========
function confirmRemoveItem(index) {
    itemToDelete = index;
    document.getElementById('confirmModal').classList.add('active');
}

// ========== Supprimer un article ==========
function removeItem(index) {
    if (cart[index]) {
        const itemName = cart[index].name;
        cart.splice(index, 1);
        saveCart();
        displayCart();
        showNotification(`${itemName} retiré du panier`);
    }
}

// ========== Vider le panier ==========
document.getElementById('clearCartBtn').addEventListener('click', () => {
    if (confirm('Êtes-vous sûr de vouloir vider votre panier ?')) {
        cart = [];
        promoApplied = false;
        promoDiscount = 0;
        saveCart();
        displayCart();
        showNotification('Panier vidé');
    }
});

// ========== Modal de confirmation ==========
document.getElementById('confirmDeleteBtn').addEventListener('click', () => {
    if (itemToDelete !== null) {
        removeItem(itemToDelete);
        itemToDelete = null;
    }
    document.getElementById('confirmModal').classList.remove('active');
});

document.getElementById('cancelDeleteBtn').addEventListener('click', () => {
    itemToDelete = null;
    document.getElementById('confirmModal').classList.remove('active');
});

// Fermer le modal en cliquant à l'extérieur
document.getElementById('confirmModal').addEventListener('click', (e) => {
    if (e.target.id === 'confirmModal') {
        itemToDelete = null;
        document.getElementById('confirmModal').classList.remove('active');
    }
});

// ========== Mettre à jour le résumé ==========
function updateSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    let total = subtotal + shippingFee - promoDiscount;
    if (total < 0) total = 0;

    document.getElementById('subtotal').textContent = subtotal.toLocaleString() + ' FCFA';
    document.getElementById('summaryItemCount').textContent = totalItems;
    document.getElementById('total').textContent = total.toLocaleString() + ' FCFA';
    
    if (shippingFee === 0) {
        document.getElementById('shippingFee').textContent = 'Gratuit';
    } else {
        document.getElementById('shippingFee').textContent = shippingFee.toLocaleString() + ' FCFA';
    }
}

// ========== Code promo ==========
document.getElementById('applyPromoBtn').addEventListener('click', () => {
    const promoCode = document.getElementById('promoCode').value.trim().toUpperCase();
    const promoMessage = document.getElementById('promoMessage');
    
    if (promoCodes[promoCode]) {
        if (promoApplied) {
            showNotification('Un code promo est déjà appliqué', 'warning');
            return;
        }
        
        promoDiscount = promoCodes[promoCode];
        promoApplied = true;
        
        document.getElementById('promoDiscount').textContent = promoDiscount.toLocaleString();
        promoMessage.style.display = 'flex';
        document.getElementById('promoCode').disabled = true;
        document.getElementById('applyPromoBtn').disabled = true;
        
        updateSummary();
        showNotification('Code promo appliqué avec succès ! ✓');
    } else {
        showNotification('Code promo invalide', 'error');
    }
});

// ========== Procéder au paiement ==========
document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
        showNotification('Votre panier est vide', 'error');
        return;
    }
    
    // Sauvegarder les informations du panier pour la page de paiement
    const orderSummary = {
        items: cart,
        subtotal: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        shippingFee: shippingFee,
        promoDiscount: promoDiscount,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + shippingFee - promoDiscount
    };
    
    localStorage.setItem('orderSummary', JSON.stringify(orderSummary));
    
    // Redirection vers la page de paiement
    window.location.href = 'checkout.html';
});

// ========== Produits recommandés ==========
const recommendedProducts = [
    {
        id: 6,
        name: 'Jupe Midi',
        price: 11000,
        image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=500',
        badge: 'Nouveau'
    },
    {
        id: 8,
        name: 'Pagne Ankara',
        price: 7500,
        image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500',
        badge: 'Populaire'
    },
    {
        id: 12,
        name: 'Sandales Femme',
        price: 15000,
        image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500',
        badge: 'Nouveau'
    },
    {
        id: 17,
        name: 'Ceinture Cuir',
        price: 8000,
        image: 'https://images.unsplash.com/photo-1624222247344-550fb60583bb?w=500',
        badge: 'Promo'
    }
];

function displayRecommendedProducts() {
    const container = document.getElementById('recommendedProducts');
    
    container.innerHTML = recommendedProducts.map(product => `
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
                <button class="btn btn-secondary btn-add-to-cart-rec" data-id="${product.id}">
                    Ajouter au panier
                </button>
            </div>
        </div>
    `).join('');
    
    // Attacher les événements
    attachRecommendedEvents();
}

function attachRecommendedEvents() {
    document.querySelectorAll('.btn-add-to-cart-rec').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.dataset.id);
            const product = recommendedProducts.find(p => p.id === productId);
            
            if (product) {
                // Ajouter au panier
                const newItem = {
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    quantity: 1,
                    image: product.image,
                    size: 'M',
                    color: 'noir'
                };
                
                // Vérifier si le produit existe déjà
                const existingIndex = cart.findIndex(item => 
                    item.id === newItem.id && 
                    item.size === newItem.size && 
                    item.color === newItem.color
                );
                
                if (existingIndex !== -1) {
                    cart[existingIndex].quantity++;
                } else {
                    cart.push(newItem);
                }
                
                saveCart();
                displayCart();
                
                // Animation du bouton
                this.textContent = 'Ajouté ✓';
                this.style.background = 'var(--success)';
                
                setTimeout(() => {
                    this.textContent = 'Ajouter au panier';
                    this.style.background = '';
                }, 2000);
                
                showNotification(`${product.name} ajouté au panier !`);
            }
        });
    });
}

// ========== Notification ==========
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'toast-notification';
    notification.textContent = message;
    
    let bgColor = 'var(--success)';
    if (type === 'error') bgColor = 'var(--danger)';
    if (type === 'warning') bgColor = 'var(--primary-orange)';
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${bgColor};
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

// ========== Ajouter des produits de test (pour démonstration) ==========
function addTestProducts() {
    if (cart.length === 0) {
        cart = [
            {
                id: 1,
                name: 'Robe Élégante',
                price: 15000,
                quantity: 1,
                size: 'L',
                color: 'noir',
                image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500'
            },
            {
                id: 7,
                name: 'Pagne Wax Premium',
                price: 8500,
                quantity: 2,
                size: 'M',
                color: 'jaune',
                image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500'
            },
            {
                id: 11,
                name: 'Sneakers Sport',
                price: 22000,
                quantity: 1,
                size: '42',
                color: 'blanc',
                image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500'
            }
        ];
        saveCart();
        displayCart();
    }
}

// ========== Initialisation ==========
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    
    // Décommenter cette ligne pour ajouter des produits de test
    // addTestProducts();
    
    console.log('Page panier chargée ✓');
    console.log('Articles dans le panier:', cart.length);
});

// ========== Keyboard shortcuts ==========
document.addEventListener('keydown', (e) => {
    // Echap pour fermer le modal
    if (e.key === 'Escape') {
        document.getElementById('confirmModal').classList.remove('active');
        itemToDelete = null;
    }
});