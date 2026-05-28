// ========== Variables globales ==========
let orderSummary = null;

// ========== Charger le résumé de commande ==========
function loadOrderSummary() {
    const saved = localStorage.getItem('orderSummary');
    if (saved) {
        orderSummary = JSON.parse(saved);
        displayOrderSummary();
    } else {
        // Pas de commande, rediriger vers le panier
        showNotification('Votre panier est vide', 'error');
        setTimeout(() => {
            window.location.href = 'panier.html';
        }, 2000);
    }
}

// ========== Afficher le résumé de commande ==========
function displayOrderSummary() {
    if (!orderSummary) return;

    const summaryItemsContainer = document.getElementById('summaryItems');
    
    // Afficher les articles
    summaryItemsContainer.innerHTML = orderSummary.items.map(item => `
        <div class="summary-item-card">
            <div class="summary-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="summary-item-info">
                <div class="summary-item-name">${item.name}</div>
                <div class="summary-item-details">
                    ${item.size ? `Taille: ${item.size}` : ''} 
                    ${item.color ? `• Couleur: ${item.color}` : ''}
                </div>
                <div class="summary-item-price">
                    <span>Qté: ${item.quantity}</span>
                    <span>${(item.price * item.quantity).toLocaleString()} FCFA</span>
                </div>
            </div>
        </div>
    `).join('');

    // Afficher les totaux
    document.getElementById('summarySubtotal').textContent = orderSummary.subtotal.toLocaleString() + ' FCFA';
    
    if (orderSummary.shippingFee === 0) {
        document.getElementById('summaryShipping').textContent = 'Gratuit';
    } else {
        document.getElementById('summaryShipping').textContent = orderSummary.shippingFee.toLocaleString() + ' FCFA';
    }
    
    if (orderSummary.promoDiscount > 0) {
        document.getElementById('promoLine').style.display = 'flex';
        document.getElementById('summaryPromo').textContent = '-' + orderSummary.promoDiscount.toLocaleString() + ' FCFA';
    }
    
    document.getElementById('summaryTotal').textContent = orderSummary.total.toLocaleString() + ' FCFA';

    // Mettre à jour le compteur du panier
    const totalItems = orderSummary.items.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('.cart-count').textContent = totalItems;
}

// ========== Gestion des modes de paiement ==========
const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
const paymentPhoneSection = document.getElementById('paymentPhoneSection');
const paymentPhone = document.getElementById('paymentPhone');

paymentMethods.forEach(method => {
    method.addEventListener('change', function() {
        if (this.value === 'cod') {
            // Paiement à la livraison - pas besoin de numéro
            paymentPhoneSection.style.display = 'none';
            paymentPhone.required = false;
        } else {
            // Paiement mobile - numéro requis
            paymentPhoneSection.style.display = 'block';
            paymentPhone.required = true;
            
            // Pré-remplir avec le numéro de téléphone si disponible
            const phoneField = document.getElementById('phone');
            if (phoneField.value && !paymentPhone.value) {
                paymentPhone.value = phoneField.value;
            }
        }
    });
});

// Synchroniser le numéro de téléphone
document.getElementById('phone').addEventListener('input', function() {
    const selectedPayment = document.querySelector('input[name="paymentMethod"]:checked').value;
    if (selectedPayment !== 'cod' && !paymentPhone.value) {
        paymentPhone.value = this.value;
    }
});

// ========== Validation du formulaire ==========
const checkoutForm = document.getElementById('checkoutForm');

checkoutForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validation personnalisée
    if (!validateForm()) {
        return;
    }
    
    // Récupérer les données du formulaire
    const formData = {
        customer: {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value
        },
        delivery: {
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            postalCode: document.getElementById('postalCode').value,
            notes: document.getElementById('notes').value
        },
        payment: {
            method: document.querySelector('input[name="paymentMethod"]:checked').value,
            phone: document.getElementById('paymentPhone').value
        },
        order: orderSummary
    };
    
    // Traiter la commande
    processOrder(formData);
});

// ========== Valider le formulaire ==========
function validateForm() {
    let isValid = true;
    const errors = [];
    
    // Vérifier les champs requis
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const city = document.getElementById('city').value;
    const terms = document.getElementById('terms').checked;
    
    if (!firstName) {
        errors.push('Le prénom est requis');
        isValid = false;
    }
    
    if (!lastName) {
        errors.push('Le nom est requis');
        isValid = false;
    }
    
    if (!phone) {
        errors.push('Le numéro de téléphone est requis');
        isValid = false;
    } else if (!/^\+?229\s?[0-9]{8}$/.test(phone.replace(/\s/g, ''))) {
        errors.push('Format de téléphone invalide (+229XXXXXXXX)');
        isValid = false;
    }
    
    if (!address) {
        errors.push('L\'adresse de livraison est requise');
        isValid = false;
    }
    
    if (!city) {
        errors.push('Veuillez sélectionner une ville');
        isValid = false;
    }
    
    // Vérifier le numéro de paiement si nécessaire
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    if (paymentMethod !== 'cod') {
        const paymentPhone = document.getElementById('paymentPhone').value.trim();
        if (!paymentPhone) {
            errors.push('Le numéro de téléphone pour le paiement est requis');
            isValid = false;
        }
    }
    
    if (!terms) {
        errors.push('Vous devez accepter les conditions générales');
        isValid = false;
    }
    
    if (!isValid) {
        showNotification(errors[0], 'error');
    }
    
    return isValid;
}

// ========== Traiter la commande ==========
function processOrder(formData) {
    // Afficher le modal de chargement
    document.getElementById('loadingModal').classList.add('active');
    
    // Simuler le traitement de la commande (3 secondes)
    setTimeout(() => {
        // Générer un numéro de commande
        const orderNumber = 'EN' + Date.now().toString().slice(-8);
        
        // Sauvegarder les détails de la commande
        const orderDetails = {
            orderNumber: orderNumber,
            date: new Date().toISOString(),
            customer: formData.customer,
            delivery: formData.delivery,
            payment: formData.payment,
            items: orderSummary.items,
            subtotal: orderSummary.subtotal,
            shippingFee: orderSummary.shippingFee,
            promoDiscount: orderSummary.promoDiscount,
            total: orderSummary.total,
            status: 'pending'
        };
        
        localStorage.setItem('lastOrder', JSON.stringify(orderDetails));
        
        // Vider le panier
        localStorage.removeItem('cart');
        localStorage.removeItem('orderSummary');
        localStorage.setItem('cartCount', '0');
        
        // Cacher le modal de chargement
        document.getElementById('loadingModal').classList.remove('active');
        
        // Rediriger vers la page de confirmation
        window.location.href = 'confirmation.html';
        
    }, 3000);
}

// ========== Pré-remplissage automatique (si connecté) ==========
function autoFillForm() {
    // Vérifier s'il y a des données utilisateur sauvegardées
    const savedUser = localStorage.getItem('userData');
    if (savedUser) {
        const user = JSON.parse(savedUser);
        
        if (user.firstName) document.getElementById('firstName').value = user.firstName;
        if (user.lastName) document.getElementById('lastName').value = user.lastName;
        if (user.phone) document.getElementById('phone').value = user.phone;
        if (user.email) document.getElementById('email').value = user.email;
        if (user.address) document.getElementById('address').value = user.address;
        if (user.city) document.getElementById('city').value = user.city;
    }
}

// ========== Validation en temps réel ==========
function setupRealtimeValidation() {
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('blur', function() {
        const value = this.value.trim();
        if (value && !/^\+?229\s?[0-9]{8}$/.test(value.replace(/\s/g, ''))) {
            this.style.borderColor = 'var(--danger)';
            showNotification('Format de téléphone invalide', 'error');
        } else {
            this.style.borderColor = '';
        }
    });
    
    const emailInput = document.getElementById('email');
    emailInput.addEventListener('blur', function() {
        const value = this.value.trim();
        if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            this.style.borderColor = 'var(--danger)';
            showNotification('Format d\'email invalide', 'error');
        } else {
            this.style.borderColor = '';
        }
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
        z-index: 10001;
        animation: slideIn 0.3s ease;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 4000);
}

// ========== Sauvegarder le brouillon ==========
function saveDraft() {
    const draft = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        postalCode: document.getElementById('postalCode').value,
        notes: document.getElementById('notes').value
    };
    
    localStorage.setItem('checkoutDraft', JSON.stringify(draft));
}

// ========== Charger le brouillon ==========
function loadDraft() {
    const saved = localStorage.getItem('checkoutDraft');
    if (saved) {
        const draft = JSON.parse(saved);
        
        if (draft.firstName) document.getElementById('firstName').value = draft.firstName;
        if (draft.lastName) document.getElementById('lastName').value = draft.lastName;
        if (draft.phone) document.getElementById('phone').value = draft.phone;
        if (draft.email) document.getElementById('email').value = draft.email;
        if (draft.address) document.getElementById('address').value = draft.address;
        if (draft.city) document.getElementById('city').value = draft.city;
        if (draft.postalCode) document.getElementById('postalCode').value = draft.postalCode;
        if (draft.notes) document.getElementById('notes').value = draft.notes;
    }
}

// Sauvegarder automatiquement toutes les 30 secondes
setInterval(saveDraft, 30000);

// ========== Raccourcis clavier ==========
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter pour soumettre
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        checkoutForm.dispatchEvent(new Event('submit'));
    }
    
    // Echap pour fermer le modal
    if (e.key === 'Escape') {
        document.getElementById('loadingModal').classList.remove('active');
    }
});

// ========== Prévenir la perte de données ==========
window.addEventListener('beforeunload', function(e) {
    const formFilled = document.getElementById('firstName').value || 
                      document.getElementById('lastName').value ||
                      document.getElementById('phone').value;
    
    if (formFilled) {
        saveDraft();
        e.preventDefault();
        e.returnValue = '';
    }
});

// ========== Initialisation ==========
document.addEventListener('DOMContentLoaded', () => {
    loadOrderSummary();
    autoFillForm();
    loadDraft();
    setupRealtimeValidation();
    
    console.log('Page checkout chargée ✓');
});