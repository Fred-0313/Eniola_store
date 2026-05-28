// ========== Variables globales ==========
let orderDetails = null;

// ========== Charger les détails de la commande ==========
function loadOrderDetails() {
    const saved = localStorage.getItem('lastOrder');
    
    if (!saved) {
        // Pas de commande trouvée, rediriger
        showNotification('Aucune commande trouvée', 'error');
        setTimeout(() => {
            window.location.href = '../index.html';
        }, 2000);
        return;
    }
    
    orderDetails = JSON.parse(saved);
    displayOrderDetails();
}

// ========== Afficher les détails de la commande ==========
function displayOrderDetails() {
    if (!orderDetails) return;

    // Numéro de commande
    document.getElementById('orderNumber').textContent = orderDetails.orderNumber;

    // Date de commande
    const orderDate = new Date(orderDetails.date);
    const formattedDate = orderDate.toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    document.getElementById('orderDate').textContent = formattedDate;

    // Estimation de livraison
    const deliveryDate = new Date(orderDate);
    const city = orderDetails.delivery.city.toLowerCase();
    
    // Villes avec livraison rapide
    const fastDelivery = ['cotonou', 'porto-novo', 'abomey-calavi'];
    
    if (fastDelivery.includes(city)) {
        deliveryDate.setHours(deliveryDate.getHours() + 2);
        document.getElementById('deliveryEstimate').textContent = 
            `Aujourd'hui, ${deliveryDate.getHours()}h-${deliveryDate.getHours() + 2}h`;
    } else {
        deliveryDate.setDate(deliveryDate.getDate() + 1);
        document.getElementById('deliveryEstimate').textContent = 
            `Demain, ${deliveryDate.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}`;
    }

    // Articles commandés
    displayOrderedItems();

    // Informations client et livraison
    displayCustomerInfo();

    // Informations de paiement
    displayPaymentInfo();

    // Résumé financier
    displayFinancialSummary();

    // Produits recommandés
    displayRecommendedProducts();
}

// ========== Afficher les articles commandés ==========
function displayOrderedItems() {
    const container = document.getElementById('orderedItems');
    
    container.innerHTML = orderDetails.items.map(item => `
        <div class="ordered-item">
            <div class="ordered-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="ordered-item-info">
                <div class="ordered-item-name">${item.name}</div>
                <div class="ordered-item-details">
                    ${item.size ? `Taille: ${item.size}` : ''} 
                    ${item.color ? `• Couleur: ${item.color}` : ''}
                </div>
                <div class="ordered-item-price">
                    <span class="ordered-item-quantity">Quantité: ${item.quantity}</span>
                    <span class="ordered-item-total">${(item.price * item.quantity).toLocaleString()} FCFA</span>
                </div>
            </div>
        </div>
    `).join('');
}

// ========== Afficher les informations client ==========
function displayCustomerInfo() {
    const customer = orderDetails.customer;
    const delivery = orderDetails.delivery;

    document.getElementById('customerName').textContent = 
        `${customer.firstName} ${customer.lastName}`;
    document.getElementById('customerPhone').textContent = customer.phone;
    document.getElementById('customerEmail').textContent = customer.email || 'Non renseigné';
    document.getElementById('deliveryAddress').textContent = delivery.address;
    
    // Capitaliser la ville
    const cityName = delivery.city.charAt(0).toUpperCase() + delivery.city.slice(1);
    document.getElementById('deliveryCity').textContent = cityName;
    
    document.getElementById('postalCode').textContent = delivery.postalCode || 'N/A';
}

// ========== Afficher les informations de paiement ==========
function displayPaymentInfo() {
    const payment = orderDetails.payment;
    const paymentMethodElement = document.getElementById('paymentMethodName');
    const paymentNote = document.getElementById('paymentNote');
    
    let methodName = '';
    let note = '';
    
    switch(payment.method) {
        case 'mtn':
            methodName = 'MTN Money';
            note = `Vous recevrez une notification de paiement sur le ${payment.phone}`;
            break;
        case 'moov':
            methodName = 'Moov Money';
            note = `Vous recevrez une notification de paiement sur le ${payment.phone}`;
            break;
        case 'celtiis':
            methodName = 'Celtiis Cash';
            note = `Vous recevrez une notification de paiement sur le ${payment.phone}`;
            break;
        case 'cod':
            methodName = 'Paiement à la livraison';
            note = 'Vous paierez en espèces lors de la réception de votre commande.';
            document.getElementById('paymentStatus').textContent = 'À la livraison';
            document.getElementById('paymentStatus').classList.remove('pending');
            document.getElementById('paymentStatus').classList.add('completed');
            break;
    }
    
    paymentMethodElement.textContent = methodName;
    paymentNote.textContent = note;
}

// ========== Afficher le résumé financier ==========
function displayFinancialSummary() {
    document.getElementById('summarySubtotal').textContent = 
        orderDetails.subtotal.toLocaleString() + ' FCFA';
    
    if (orderDetails.shippingFee === 0) {
        document.getElementById('summaryShipping').textContent = 'Gratuit';
    } else {
        document.getElementById('summaryShipping').textContent = 
            orderDetails.shippingFee.toLocaleString() + ' FCFA';
    }
    
    if (orderDetails.promoDiscount > 0) {
        document.getElementById('promoLine').style.display = 'flex';
        document.getElementById('summaryPromo').textContent = 
            '-' + orderDetails.promoDiscount.toLocaleString() + ' FCFA';
    }
    
    document.getElementById('summaryTotal').textContent = 
        orderDetails.total.toLocaleString() + ' FCFA';
}

// ========== Produits recommandés ==========
const recommendedProducts = [
    {
        id: 5,
        name: 'T-shirt Sport',
        price: 5000,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
        badge: 'Nouveau'
    },
    {
        id: 10,
        name: 'Pagne Dashiki',
        price: 9000,
        image: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=500',
        badge: 'Populaire'
    },
    {
        id: 14,
        name: 'Mocassins Homme',
        price: 18000,
        image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=500',
        badge: 'Nouveau'
    },
    {
        id: 20,
        name: 'Lunettes Soleil',
        price: 15000,
        image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500',
        badge: 'Tendance'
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
                <button class="btn btn-secondary btn-add-to-cart" data-id="${product.id}">
                    Ajouter au panier
                </button>
            </div>
        </div>
    `).join('');
    
    // Attacher les événements
    attachProductEvents();
}

function attachProductEvents() {
    document.querySelectorAll('.btn-add-to-cart').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.dataset.id);
            const product = recommendedProducts.find(p => p.id === productId);
            
            if (product) {
                // Charger le panier actuel
                let cart = JSON.parse(localStorage.getItem('cart') || '[]');
                
                // Ajouter le produit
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
                
                // Sauvegarder
                localStorage.setItem('cart', JSON.stringify(cart));
                
                // Mettre à jour le compteur
                const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
                localStorage.setItem('cartCount', totalItems);
                document.querySelector('.cart-count').textContent = totalItems;
                
                // Animation du bouton
                this.textContent = 'Ajouté ✓';
                this.style.background = 'var(--success)';
                
                // Animation du panier
                const cartIcon = document.querySelector('.cart-btn');
                cartIcon.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    cartIcon.style.transform = 'scale(1)';
                }, 300);
                
                setTimeout(() => {
                    this.textContent = 'Ajouter au panier';
                    this.style.background = '';
                }, 2000);
                
                showNotification(`${product.name} ajouté au panier !`);
            }
        });
    });
}

// ========== Envoyer un email de confirmation (simulation) ==========
function sendConfirmationEmail() {
    // En production, cela enverrait un vrai email via une API backend
    console.log('Email de confirmation envoyé à:', orderDetails.customer.email);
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

// ========== Animation confetti (célébration) ==========
function celebrateOrder() {
    // Animation simple de célébration
    const colors = ['#1e3a8a', '#f97316', '#10b981', '#fbbf24'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                top: -10px;
                left: ${Math.random() * 100}%;
                border-radius: 50%;
                animation: fall ${2 + Math.random() * 2}s linear;
                z-index: 10000;
                pointer-events: none;
            `;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                document.body.removeChild(confetti);
            }, 4000);
        }, i * 50);
    }
}

// Animation CSS pour les confettis
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========== Sauvegarder dans l'historique des commandes ==========
function saveToOrderHistory() {
    let orderHistory = JSON.parse(localStorage.getItem('orderHistory') || '[]');
    orderHistory.unshift(orderDetails); // Ajouter au début
    
    // Garder seulement les 20 dernières commandes
    if (orderHistory.length > 20) {
        orderHistory = orderHistory.slice(0, 20);
    }
    
    localStorage.setItem('orderHistory', JSON.stringify(orderHistory));
}

// ========== Initialisation ==========
document.addEventListener('DOMContentLoaded', () => {
    loadOrderDetails();
    
    if (orderDetails) {
        celebrateOrder();
        saveToOrderHistory();
        
        // Envoyer l'email de confirmation
        if (orderDetails.customer.email) {
            sendConfirmationEmail();
        }
        
        // Afficher une notification de bienvenue
        setTimeout(() => {
            showNotification('Votre commande a été confirmée avec succès ! 🎉');
        }, 1000);
    }
    
    // Mettre à jour le compteur du panier (doit être à 0)
    document.querySelector('.cart-count').textContent = '0';
    
    console.log('Page confirmation chargée ✓');
    console.log('Commande:', orderDetails?.orderNumber);
});

// ========== Nettoyage au changement de page ==========
window.addEventListener('beforeunload', () => {
    // Nettoyer le brouillon de checkout
    localStorage.removeItem('checkoutDraft');
});