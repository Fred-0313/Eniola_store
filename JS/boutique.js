// ========== Base de données des produits (simulation) ==========
const allProducts = [
    // Vêtements
    { id: 1, name: 'Robe Élégante', category: 'vetements', price: 15000, size: ['S', 'M', 'L'], color: 'noir', image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500', stock: 'in-stock', description: 'Robe élégante pour toutes occasions' },
    { id: 2, name: 'Chemise Homme', category: 'vetements', price: 9600, size: ['M', 'L', 'XL'], color: 'bleu', image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500', stock: 'in-stock', description: 'Chemise confortable en coton' },
    { id: 3, name: 'Pantalon Chic', category: 'vetements', price: 12000, size: ['M', 'L', 'XL'], color: 'noir', image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500', stock: 'in-stock', description: 'Pantalon élégant pour homme' },
    { id: 4, name: 'Blouse Femme', category: 'vetements', price: 8500, size: ['S', 'M', 'L'], color: 'blanc', image: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=500', stock: 'coming-soon', description: 'Blouse légère et confortable' },
    { id: 5, name: 'T-shirt Sport', category: 'vetements', price: 5000, size: ['S', 'M', 'L', 'XL'], color: 'rouge', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500', stock: 'in-stock', description: 'T-shirt respirant pour le sport' },
    { id: 6, name: 'Jupe Midi', category: 'vetements', price: 11000, size: ['S', 'M', 'L'], color: 'rose', image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=500', stock: 'in-stock', description: 'Jupe midi tendance' },
    
    // Pagnes
    { id: 7, name: 'Pagne Wax Premium', category: 'pagnes', price: 8500, size: ['M', 'L'], color: 'jaune', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500', stock: 'in-stock', description: 'Pagne traditionnel de qualité' },
    { id: 8, name: 'Pagne Ankara', category: 'pagnes', price: 7500, size: ['M', 'L'], color: 'rouge', image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500', stock: 'in-stock', description: 'Pagne coloré ankara' },
    { id: 9, name: 'Pagne Kente', category: 'pagnes', price: 12000, size: ['M', 'L'], color: 'violet', image: 'https://images.unsplash.com/photo-1617070653480-2ff5f4e0f8d6?w=500', stock: 'coming-soon', description: 'Pagne kente traditionnel' },
    { id: 10, name: 'Pagne Dashiki', category: 'pagnes', price: 9000, size: ['M', 'L'], color: 'vert', image: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=500', stock: 'in-stock', description: 'Pagne dashiki vibrant' },
    
    // Chaussures
    { id: 11, name: 'Sneakers Sport', category: 'chaussures', price: 22000, size: ['39', '40', '41', '42'], color: 'blanc', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500', stock: 'in-stock', description: 'Sneakers confortables' },
    { id: 12, name: 'Sandales Femme', category: 'chaussures', price: 15000, size: ['36', '37', '38'], color: 'noir', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500', stock: 'in-stock', description: 'Sandales élégantes' },
    { id: 13, name: 'Bottes Cuir', category: 'chaussures', price: 35000, size: ['39', '40', '41'], color: 'noir', image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=500', stock: 'coming-soon', description: 'Bottes en cuir véritable' },
    { id: 14, name: 'Mocassins Homme', category: 'chaussures', price: 18000, size: ['40', '41', '42', '43'], color: 'noir', image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=500', stock: 'in-stock', description: 'Mocassins élégants' },
    { id: 15, name: 'Baskets Running', category: 'chaussures', price: 25000, size: ['39', '40', '41', '42'], color: 'bleu', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', stock: 'in-stock', description: 'Baskets pour la course' },
    
    // Accessoires
    { id: 16, name: 'Sac à Main', category: 'accessoires', price: 18000, size: ['unique'], color: 'noir', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500', stock: 'in-stock', description: 'Sac à main élégant' },
    { id: 17, name: 'Ceinture Cuir', category: 'accessoires', price: 8000, size: ['M', 'L'], color: 'noir', image: 'https://images.unsplash.com/photo-1624222247344-550fb60583bb?w=500', stock: 'in-stock', description: 'Ceinture en cuir' },
    { id: 18, name: 'Chapeau Soleil', category: 'accessoires', price: 6500, size: ['unique'], color: 'beige', image: 'https://images.unsplash.com/photo-1523359346063-d879354c0ea5?w=500', stock: 'in-stock', description: 'Chapeau de soleil' },
    { id: 19, name: 'Collier Perles', category: 'accessoires', price: 12000, size: ['unique'], color: 'jaune', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500', stock: 'coming-soon', description: 'Collier en perles' },
    { id: 20, name: 'Lunettes Soleil', category: 'accessoires', price: 15000, size: ['unique'], color: 'noir', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500', stock: 'in-stock', description: 'Lunettes de soleil tendance' },
    { id: 21, name: 'Montre Homme', category: 'accessoires', price: 45000, size: ['unique'], color: 'noir', image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500', stock: 'in-stock', description: 'Montre élégante' },
    
    // Produits supplémentaires
    { id: 22, name: 'Pull Hiver', category: 'vetements', price: 14000, size: ['M', 'L', 'XL'], color: 'bleu', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500', stock: 'coming-soon', description: 'Pull chaud pour l\'hiver' },
    { id: 23, name: 'Short Sport', category: 'vetements', price: 7000, size: ['S', 'M', 'L'], color: 'noir', image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500', stock: 'in-stock', description: 'Short de sport confortable' },
    { id: 24, name: 'Veste Jean', category: 'vetements', price: 16000, size: ['S', 'M', 'L', 'XL'], color: 'bleu', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500', stock: 'in-stock', description: 'Veste en jean classique' }
];

// ========== Variables globales ==========
let filteredProducts = [...allProducts];
let currentPage = 1;
const productsPerPage = 12;

// ========== Fonction pour afficher les produits ==========
function displayProducts(products, page = 1) {
    const productsGrid = document.getElementById('productsGrid');
    const noResults = document.getElementById('noResults');
    
    // Pagination
    const startIndex = (page - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const paginatedProducts = products.slice(startIndex, endIndex);
    
    if (paginatedProducts.length === 0) {
        productsGrid.style.display = 'none';
        noResults.style.display = 'block';
        document.getElementById('pagination').style.display = 'none';
        updateResultsCount(0, 0, 0);
        return;
    }
    
    productsGrid.style.display = 'grid';
    noResults.style.display = 'none';
    document.getElementById('pagination').style.display = 'flex';
    
    productsGrid.innerHTML = paginatedProducts.map(product => `
        <div class="product-card" data-id="${product.id}">
            ${product.stock === 'coming-soon' ? 
                '<div class="product-stock-status coming-soon">À venir</div>' : 
                '<div class="product-badge">Nouveau</div>'}
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-overlay">
                    <button class="btn-icon btn-favorite" data-id="${product.id}">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button class="btn-icon btn-quick-view" data-id="${product.id}">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">${product.price.toLocaleString()} FCFA</div>
                ${product.stock === 'in-stock' ? 
                    '<button class="btn btn-secondary btn-add-cart" data-id="' + product.id + '">Ajouter au panier</button>' :
                    '<button class="btn btn-secondary" disabled>Bientôt disponible</button>'}
            </div>
        </div>
    `).join('');
    
    // Mise à jour du compteur
    updateResultsCount(startIndex + 1, Math.min(endIndex, products.length), products.length);
    
    // Mise à jour de la pagination
    updatePagination(products.length, page);
    
    // Réattacher les événements
    attachProductEvents();
}

// ========== Mise à jour du compteur de résultats ==========
function updateResultsCount(start, end, total) {
    document.getElementById('resultsCount').textContent = 
        `Affichage de ${start}-${end} sur ${total} produits`;
}

// ========== Mise à jour de la pagination ==========
function updatePagination(totalProducts, currentPage) {
    const totalPages = Math.ceil(totalProducts / productsPerPage);
    const pageNumbers = document.getElementById('pageNumbers');
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    
    // Boutons précédent/suivant
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
    
    // Numéros de page
    let pagesHTML = '';
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            pagesHTML += `<button class="page-number ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            pagesHTML += '<span style="padding: 0 0.5rem;">...</span>';
        }
    }
    pageNumbers.innerHTML = pagesHTML;
    
    // Événements de pagination
    document.querySelectorAll('.page-number').forEach(btn => {
        btn.addEventListener('click', () => {
            currentPage = parseInt(btn.dataset.page);
            displayProducts(filteredProducts, currentPage);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
}

// ========== Événements de pagination ==========
document.getElementById('prevPage').addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        displayProducts(filteredProducts, currentPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

document.getElementById('nextPage').addEventListener('click', () => {
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        displayProducts(filteredProducts, currentPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

// ========== Fonction de filtrage ==========
function applyFilters() {
    currentPage = 1;
    
    // Recherche
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    // Catégories
    const selectedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked'))
        .map(cb => cb.value);
    
    // Prix
    const maxPrice = parseInt(document.getElementById('maxPrice').value) || 100000;
    
    // Tailles
    const selectedSizes = Array.from(document.querySelectorAll('input[name="size"]:checked'))
        .map(cb => cb.value);
    
    // Couleurs
    const selectedColors = Array.from(document.querySelectorAll('input[name="color"]:checked'))
        .map(cb => cb.value);
    
    // Stock
    const stockFilter = document.querySelector('input[name="stock"]:checked').value;
    
    // Appliquer les filtres
    filteredProducts = allProducts.filter(product => {
        // Recherche
        if (searchTerm && !product.name.toLowerCase().includes(searchTerm)) {
            return false;
        }
        
        // Catégorie
        if (selectedCategories.length > 0 && !selectedCategories.includes('all')) {
            if (!selectedCategories.includes(product.category)) {
                return false;
            }
        }
        
        // Prix
        if (product.price > maxPrice) {
            return false;
        }
        
        // Taille
        if (selectedSizes.length > 0) {
            if (!product.size.some(size => selectedSizes.includes(size))) {
                return false;
            }
        }
        
        // Couleur
        if (selectedColors.length > 0) {
            if (!selectedColors.includes(product.color)) {
                return false;
            }
        }
        
        // Stock
        if (stockFilter === 'in-stock' && product.stock !== 'in-stock') {
            return false;
        }
        if (stockFilter === 'coming-soon' && product.stock !== 'coming-soon') {
            return false;
        }
        
        return true;
    });
    
    // Appliquer le tri
    applySorting();
    
    displayProducts(filteredProducts, currentPage);
}

// ========== Fonction de tri ==========
function applySorting() {
    const sortBy = document.getElementById('sortBy').value;
    
    switch(sortBy) {
        case 'name-asc':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'price-asc':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            filteredProducts.sort((a, b) => b.id - a.id);
            break;
    }
}

// ========== Événements des filtres ==========
document.getElementById('searchInput').addEventListener('input', applyFilters);
document.querySelectorAll('input[name="category"]').forEach(cb => {
    cb.addEventListener('change', applyFilters);
});
document.querySelectorAll('input[name="size"]').forEach(cb => {
    cb.addEventListener('change', applyFilters);
});
document.querySelectorAll('input[name="color"]').forEach(cb => {
    cb.addEventListener('change', applyFilters);
});
document.querySelectorAll('input[name="stock"]').forEach(radio => {
    radio.addEventListener('change', applyFilters);
});

// Prix slider
const priceSlider = document.getElementById('priceSlider');
const maxPriceInput = document.getElementById('maxPrice');
const maxPriceDisplay = document.getElementById('maxPriceDisplay');

priceSlider.addEventListener('input', (e) => {
    const value = e.target.value;
    maxPriceInput.value = value;
    maxPriceDisplay.textContent = parseInt(value).toLocaleString() + ' FCFA';
    applyFilters();
});

maxPriceInput.addEventListener('change', (e) => {
    const value = e.target.value;
    priceSlider.value = value;
    maxPriceDisplay.textContent = parseInt(value).toLocaleString() + ' FCFA';
    applyFilters();
});

// Tri
document.getElementById('sortBy').addEventListener('change', () => {
    applySorting();
    displayProducts(filteredProducts, currentPage);
});

// ========== Vue Grille/Liste ==========
document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        const view = this.dataset.view;
        const productsGrid = document.getElementById('productsGrid');
        
        if (view === 'list') {
            productsGrid.classList.add('list-view');
        } else {
            productsGrid.classList.remove('list-view');
        }
    });
});

// ========== Réinitialiser les filtres ==========
document.querySelector('.btn-reset-filters').addEventListener('click', () => {
    document.getElementById('searchInput').value = '';
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
    document.querySelector('input[name="category"][value="all"]').checked = true;
    document.querySelector('input[name="stock"][value="all"]').checked = true;
    document.getElementById('maxPrice').value = 100000;
    document.getElementById('priceSlider').value = 100000;
    maxPriceDisplay.textContent = '100,000 FCFA';
    applyFilters();
});

// ========== Toggle filtres mobile ==========
document.getElementById('filterToggle').addEventListener('click', () => {
    document.getElementById('filters').classList.toggle('active');
});

// ========== Attacher les événements des produits ==========
function attachProductEvents() {
    // Ajout au panier
    document.querySelectorAll('.btn-add-cart').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.dataset.id);
            const product = allProducts.find(p => p.id === productId);
            
            this.textContent = 'Ajouté ✓';
            this.style.background = 'var(--success)';
            
            // Mettre à jour le compteur de panier
            let cartCount = parseInt(localStorage.getItem('cartCount') || '0');
            cartCount++;
            localStorage.setItem('cartCount', cartCount);
            document.querySelector('.cart-count').textContent = cartCount;
            
            // Animation
            const cartIcon = document.querySelector('.cart-btn');
            cartIcon.style.transform = 'scale(1.2)';
            setTimeout(() => {
                cartIcon.style.transform = 'scale(1)';
            }, 300);
            
            setTimeout(() => {
                this.textContent = 'Ajouter au panier';
                this.style.background = '';
            }, 2000);
            
            // Notification
            showNotification(`${product.name} ajouté au panier !`);
        });
    });
    
    // Favoris
    document.querySelectorAll('.btn-favorite').forEach(btn => {
        btn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if (this.classList.contains('favorited')) {
                icon.style.color = '';
                this.classList.remove('favorited');
                showNotification('Retiré des favoris');
            } else {
                icon.style.color = 'var(--danger)';
                this.classList.add('favorited');
                showNotification('Ajouté aux favoris ❤️');
            }
        });
    });
    
    // Aperçu rapide
    document.querySelectorAll('.btn-quick-view').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.dataset.id);
            const product = allProducts.find(p => p.id === productId);
            showNotification(`Aperçu de ${product.name}`);
        });
    });
}

// Fonction de notification (réutilisée)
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

// ========== Initialisation ==========
document.addEventListener('DOMContentLoaded', () => {
    displayProducts(filteredProducts, currentPage);
    
    // Charger le compteur du panier
    const savedCount = localStorage.getItem('cartCount');
    if (savedCount) {
        document.querySelector('.cart-count').textContent = savedCount;
    }
    
    // Vérifier si une catégorie est passée en paramètre URL
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('cat');
    if (category) {
        document.querySelector(`input[name="category"][value="${category}"]`).checked = true;
        document.querySelector('input[name="category"][value="all"]').checked = false;
        applyFilters();
    }
});