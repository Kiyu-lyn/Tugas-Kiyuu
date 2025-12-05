const products = [
    {
        id: 1,
        name: "Tas Ransel Samsonite Urban",
        description: "Tas ransel dengan bahan tahan air, cocok untuk aktivitas sehari-hari dan perjalanan ringan.",
        price: 450000,
        category: "backpack",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        brand: "Samsonite"
    },
    {
        id: 2,
        name: "Tas Tangan Gucci Marmont",
        description: "Tas tangan premium dengan desain elegan, cocok untuk acara formal dan pesta.",
        price: 1250000,
        category: "handbag",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        brand: "Gucci"
    },
    {
        id: 3,
        name: "Tas Laptop Lenovo Professional",
        description: "Tas laptop dengan kompartemen khusus untuk laptop 15 inci dan aksesori lainnya.",
        price: 350000,
        category: "laptop",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w-800&q=80",
        brand: "Lenovo"
    },
    {
        id: 4,
        name: "Tas Travel American Tourister",
        description: "Tas travel dengan roda dan expandable system, kapasitas 70L untuk perjalanan jauh.",
        price: 850000,
        category: "travel",
        image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        brand: "American Tourister"
    },
    {
        id: 5,
        name: "Tas Ransel Nike Heritage",
        description: "Tas ransel sporty dengan banyak kompartemen, ideal untuk olahraga dan aktivitas outdoor.",
        price: 320000,
        category: "backpack",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        brand: "Nike"
    },
    {
        id: 6,
        name: "Tas Tangan Chanel Classic Flap",
        description: "Tas tangan iconic dengan rantai emas dan bahan kulit lambskin yang mewah.",
        price: 1850000,
        category: "handbag",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        brand: "Chanel"
    },
    {
        id: 7,
        name: "Tas Laptop HP Executive",
        description: "Tas laptop dengan desain professional, kompartemen terorganisir untuk kebutuhan bisnis.",
        price: 420000,
        category: "laptop",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        brand: "HP"
    },
    {
        id: 8,
        name: "Tas Travel Delsey Helium",
        description: "Tas travel ringan dengan sistem keamanan TSA lock, cocok untuk perjalanan internasional.",
        price: 950000,
        category: "travel",
        image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        brand: "Delsey"
    }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

const navItems = document.querySelectorAll('.nav-item');
const pages = document.querySelectorAll('.page');
const pageTitle = document.getElementById('page-title');
const pageSubtitle = document.getElementById('page-subtitle');
const userStatus = document.getElementById('user-status');
const btnLogout = document.querySelector('.btn-logout');
const cartCount = document.querySelector('.cart-count');
const productsContainer = document.getElementById('products-container');
const categoryFilter = document.getElementById('category-filter');
const priceFilter = document.getElementById('price-filter');
const cartItemsContainer = document.getElementById('cart-items');
const subtotalElement = document.getElementById('subtotal');
const shippingElement = document.getElementById('shipping');
const totalElement = document.getElementById('total');
const proceedCheckoutBtn = document.getElementById('proceed-checkout');
const continueShoppingBtn = document.getElementById('continue-shopping');
const goToCatalogBtn = document.getElementById('go-to-catalog');
const checkoutSummary = document.getElementById('checkout-summary');
const backToCartBtn = document.getElementById('back-to-cart');
const nextStepBtn = document.getElementById('next-step');
const productModal = document.getElementById('product-modal');
const closeModal = document.querySelector('.close-modal');
const modalBody = document.getElementById('modal-body');
const notification = document.getElementById('notification');
const notificationText = document.getElementById('notification-text');
const exploreCatalogBtn = document.getElementById('explore-catalog');

function formatRupiah(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
}

function showNotification(message, isError = false) {
    notificationText.textContent = message;
    notification.style.backgroundColor = isError ? '#f44336' : '#4CAF50';
    notification.style.display = 'block';
    
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    localStorage.setItem('cart', JSON.stringify(cart));
    
    if (document.getElementById('cart-page').classList.contains('active')) {
        renderCartItems();
        updateCartSummary();
    }
    
    if (document.getElementById('checkout-page').classList.contains('active')) {
        renderCheckoutSummary();
    }
}

function renderProducts(filteredProducts = products) {
    productsContainer.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        productsContainer.innerHTML = `
            <div class="empty-catalog" style="grid-column: 1 / -1; text-align: center; padding: 40px;">
                <i class="fas fa-search" style="font-size: 3rem; color: #ddd; margin-bottom: 20px;"></i>
                <h3 style="color: #666; margin-bottom: 10px;">Produk tidak ditemukan</h3>
                <p style="color: #999;">Coba filter dengan kategori atau harga yang berbeda</p>
            </div>
        `;
        return;
    }
    
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description.substring(0, 80)}...</p>
                <div class="product-price">${formatRupiah(product.price)}</div>
                <div class="product-actions">
                    <button class="btn-secondary view-details" data-id="${product.id}">Detail</button>
                    <button class="btn-primary add-to-cart" data-id="${product.id}">+ Keranjang</button>
                </div>
            </div>
        `;
        productsContainer.appendChild(productCard);
    });
    
    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            showProductDetails(productId);
        });
    });
    
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            addToCart(productId);
        });
    });
}

function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    
    modalBody.innerHTML = `
        <div class="product-detail">
            <div class="product-detail-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-detail-info">
                <h2>${product.name}</h2>
                <div class="product-brand">Merk: ${product.brand}</div>
                <div class="product-category">Kategori: ${getCategoryName(product.category)}</div>
                <div class="product-price">${formatRupiah(product.price)}</div>
                <p class="product-description">${product.description}</p>
                <div class="product-detail-actions">
                    <button class="btn-secondary close-detail-modal">Tutup</button>
                    <button class="btn-primary add-to-cart-modal" data-id="${product.id}">+ Tambah ke Keranjang</button>
                </div>
            </div>
        </div>
    `;
    
    productModal.style.display = 'flex';
    
    document.querySelector('.close-detail-modal').addEventListener('click', () => {
        productModal.style.display = 'none';
    });
    
    document.querySelector('.add-to-cart-modal').addEventListener('click', () => {
        addToCart(productId);
        productModal.style.display = 'none';
    });
}

function getCategoryName(category) {
    const categories = {
        backpack: 'Tas Ransel',
        handbag: 'Tas Tangan',
        laptop: 'Tas Laptop',
        travel: 'Tas Travel'
    };
    return categories[category] || category;
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    updateCart();
    showNotification(`${product.name} telah ditambahkan ke keranjang`);
}

function renderCartItems() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Keranjang Anda masih kosong</h3>
                <p>Tambahkan beberapa produk dari katalog</p>
                <button class="btn-primary" id="go-to-catalog">Lihat Katalog</button>
            </div>
        `;
        
        document.getElementById('go-to-catalog').addEventListener('click', () => {
            switchPage('catalog');
        });
        
        proceedCheckoutBtn.disabled = true;
        return;
    }
    
    cartItemsContainer.innerHTML = '';
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <div class="cart-item-price">${formatRupiah(item.price)}</div>
                <div class="cart-item-actions">
                    <div class="quantity-control">
                        <button class="quantity-btn decrease-quantity" data-id="${item.id}">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn increase-quantity" data-id="${item.id}">+</button>
                    </div>
                    <button class="remove-item" data-id="${item.id}">Hapus</button>
                </div>
            </div>
        `;
        cartItemsContainer.appendChild(cartItem);
    });
    
    document.querySelectorAll('.decrease-quantity').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            updateQuantity(productId, -1);
        });
    });
    
    document.querySelectorAll('.increase-quantity').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            updateQuantity(productId, 1);
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            removeFromCart(productId);
        });
    });
    
    proceedCheckoutBtn.disabled = false;
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        item.quantity += change;
        
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    showNotification('Produk telah dihapus dari keranjang');
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 500000 ? 0 : 15000;
    const total = subtotal + shipping;
    
    subtotalElement.textContent = formatRupiah(subtotal);
    shippingElement.textContent = formatRupiah(shipping);
    totalElement.textContent = formatRupiah(total);
}

function renderCheckoutSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = document.getElementById('shipping-method').value === 'express' ? 30000 : 15000;
    const total = subtotal + shipping;
    
    checkoutSummary.innerHTML = '';
    
    cart.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'checkout-item';
        itemElement.innerHTML = `
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; padding-bottom: 10px; border-bottom: 1px solid #f0f0f0;">
                <div>
                    <div style="font-weight: 500;">${item.name}</div>
                    <div style="font-size: 0.9rem; color: #666;">${item.quantity} x ${formatRupiah(item.price)}</div>
                </div>
                <div style="font-weight: 500;">${formatRupiah(item.price * item.quantity)}</div>
            </div>
        `;
        checkoutSummary.appendChild(itemElement);
    });
    
    const summaryElement = document.createElement('div');
    summaryElement.className = 'checkout-summary-total';
    summaryElement.innerHTML = `
        <div style="display: flex; justify-content: space-between; margin-top: 15px; padding-top: 15px; border-top: 1px solid #f0f0f0;">
            <div>Subtotal</div>
            <div>${formatRupiah(subtotal)}</div>
        </div>
        <div style="display: flex; justify-content: space-between; margin-top: 10px;">
            <div>Ongkos Kirim</div>
            <div>${formatRupiah(shipping)}</div>
        </div>
        <div style="display: flex; justify-content: space-between; margin-top: 15px; padding-top: 15px; border-top: 1px solid #f0f0f0; font-weight: 700; font-size: 1.1rem; color: #0288D1;">
            <div>Total</div>
            <div>${formatRupiah(total)}</div>
        </div>
    `;
    checkoutSummary.appendChild(summaryElement);
}

function filterProducts() {
    const selectedCategory = categoryFilter.value;
    const selectedPrice = priceFilter.value;
    
    let filtered = products;
    
    if (selectedCategory !== 'all') {
        filtered = filtered.filter(product => product.category === selectedCategory);
    }
    
    if (selectedPrice !== 'all') {
        filtered = filtered.filter(product => {
            if (selectedPrice === 'low') return product.price <= 300000;
            if (selectedPrice === 'medium') return product.price > 300000 && product.price <= 700000;
            if (selectedPrice === 'high') return product.price > 700000;
            return true;
        });
    }
    
    renderProducts(filtered);
}

function switchPage(pageName) {
    navItems.forEach(item => {
        if (item.dataset.page === pageName) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    
    pages.forEach(page => {
        if (page.id === `${pageName}-page`) {
            page.classList.add('active');
        } else {
            page.classList.remove('active');
        }
    });
    
    const pageTitles = {
        home: 'Selamat Datang di KIYUU',
        account: 'Akun Saya',
        catalog: 'Katalog Tas',
        cart: 'Keranjang Belanja',
        checkout: 'Checkout',
        contact: 'Hubungi Kami'
    };
    
    const pageSubtitles = {
        home: 'Temukan tas berkualitas untuk gaya hidup Anda',
        account: 'Kelola akun Anda',
        catalog: 'Pilih tas favorit Anda',
        cart: 'Produk yang akan Anda beli',
        checkout: 'Selesaikan pembelian Anda',
        contact: 'Tim kami siap membantu Anda'
    };
    
    pageTitle.textContent = pageTitles[pageName];
    pageSubtitle.textContent = pageSubtitles[pageName];
    
    switch(pageName) {
        case 'catalog':
            renderProducts();
            break;
        case 'cart':
            renderCartItems();
            updateCartSummary();
            break;
        case 'checkout':
            renderCheckoutSummary();
            break;
    }
}

function loginUser(email, password) {
    if (email && password) {
        currentUser = {
            email: email,
            name: email.split('@')[0],
            loginTime: new Date().toISOString()
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateUserStatus();
        showNotification('Login berhasil!');
        switchPage('home');
        return true;
    }
    return false;
}

function registerUser(name, email, password, phone) {
    if (name && email && password && phone) {
        currentUser = {
            name: name,
            email: email,
            phone: phone,
            registerTime: new Date().toISOString()
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateUserStatus();
        showNotification('Registrasi berhasil!');
        
        document.querySelectorAll('.tab-btn').forEach(btn => {
            if (btn.dataset.tab === 'login') {
                btn.click();
            }
        });
        
        return true;
    }
    return false;
}

function logoutUser() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUserStatus();
    showNotification('Anda telah logout');
}

function updateUserStatus() {
    if (currentUser) {
        userStatus.textContent = `Halo, ${currentUser.name}`;
        btnLogout.style.display = 'block';
    } else {
        userStatus.textContent = 'Belum login';
        btnLogout.style.display = 'none';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateCart();
    updateUserStatus();
    renderProducts();
    
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const pageName = item.dataset.page;
            switchPage(pageName);
        });
    });
    
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.dataset.tab;
            
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            document.querySelectorAll('.account-form').forEach(form => {
                if (form.id === `${tabName}-form`) {
                    form.classList.add('active');
                } else {
                    form.classList.remove('active');
                }
            });
        });
    });
    
    document.querySelectorAll('.switch-tab').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const tabName = e.target.dataset.tab;
            
            document.querySelectorAll('.tab-btn').forEach(btn => {
                if (btn.dataset.tab === tabName) {
                    btn.click();
                }
            });
        });
    });
    
    categoryFilter.addEventListener('change', filterProducts);
    priceFilter.addEventListener('change', filterProducts);
    
    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        
        if (loginUser(email, password)) {
            document.getElementById('loginForm').reset();
        } else {
            showNotification('Email dan password harus diisi', true);
        }
    });
    
    document.getElementById('registerForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        const phone = document.getElementById('register-phone').value;
        
        if (registerUser(name, email, password, phone)) {
            document.getElementById('registerForm').reset();
        } else {
            showNotification('Semua field harus diisi', true);
        }
    });
    
    btnLogout.addEventListener('click', logoutUser);
    
    continueShoppingBtn.addEventListener('click', () => {
        switchPage('catalog');
    });
    
    proceedCheckoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('Keranjang masih kosong', true);
            return;
        }
        
        if (!currentUser) {
            showNotification('Silakan login terlebih dahulu', true);
            switchPage('account');
            return;
        }
        
        switchPage('checkout');
    });
    
    backToCartBtn.addEventListener('click', () => {
        switchPage('cart');
    });
    
    nextStepBtn.addEventListener('click', () => {
        const fullname = document.getElementById('fullname').value;
        const address = document.getElementById('address').value;
        const city = document.getElementById('city').value;
        const postal = document.getElementById('postal').value;
        const phone = document.getElementById('phone').value;
        
        if (!fullname || !address || !city || !postal || !phone) {
            showNotification('Harap lengkapi semua informasi pengiriman', true);
            return;
        }
        
        document.querySelectorAll('.step').forEach((step, index) => {
            if (index === 1) {
                step.classList.add('active');
            } else if (index > 1) {
                step.classList.remove('active');
            }
        });
        
        checkoutSummary.innerHTML += `
            <div style="margin-top: 20px; padding: 20px; background-color: #f8fafc; border-radius: 5px;">
                <h4 style="color: #0288D1; margin-bottom: 10px;">Informasi Pengiriman</h4>
                <p><strong>Nama:</strong> ${fullname}</p>
                <p><strong>Alamat:</strong> ${address}</p>
                <p><strong>Kota:</strong> ${city}, Kode Pos: ${postal}</p>
                <p><strong>Telepon:</strong> ${phone}</p>
            </div>
            <div style="margin-top: 20px; padding: 20px; background-color: #f8fafc; border-radius: 5px;">
                <h4 style="color: #0288D1; margin-bottom: 10px;">Metode Pembayaran</h4>
                <div style="margin-bottom: 10px;">
                    <input type="radio" id="bank-transfer" name="payment" checked>
                    <label for="bank-transfer">Transfer Bank</label>
                </div>
                <div style="margin-bottom: 10px;">
                    <input type="radio" id="credit-card" name="payment">
                    <label for="credit-card">Kartu Kredit</label>
                </div>
                <div>
                    <input type="radio" id="cod" name="payment">
                    <label for="cod">Bayar di Tempat (COD)</label>
                </div>
            </div>
            <div style="margin-top: 20px;">
                <button class="btn-primary" id="confirm-order" style="width: 100%;">Konfirmasi Pesanan</button>
            </div>
        `;
        
        nextStepBtn.style.display = 'none';
        backToCartBtn.textContent = 'Ubah Informasi';
        
        setTimeout(() => {
            document.getElementById('confirm-order').addEventListener('click', () => {
                showNotification('Pesanan berhasil! Kami akan menghubungi Anda untuk konfirmasi.', false);
                
                cart = [];
                updateCart();
                
                document.getElementById('checkoutForm').reset();
                
                setTimeout(() => {
                    switchPage('home');
                    
                    document.querySelectorAll('.step').forEach((step, index) => {
                        if (index === 0) {
                            step.classList.add('active');
                        } else {
                            step.classList.remove('active');
                        }
                    });
                    
                    nextStepBtn.style.display = 'block';
                    backToCartBtn.textContent = 'Kembali ke Keranjang';
                }, 3000);
            });
        }, 100);
    });
    
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Pesan Anda telah terkirim. Kami akan membalas dalam 24 jam.');
        document.getElementById('contactForm').reset();
    });
    
    closeModal.addEventListener('click', () => {
        productModal.style.display = 'none';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === productModal) {
            productModal.style.display = 'none';
        }
    });
    
    exploreCatalogBtn.addEventListener('click', () => {
        switchPage('catalog');
    });
    
    const searchInput = document.querySelector('.search-box input');
    const searchButton = document.querySelector('.search-box button');
    
    function performSearch() {
        const query = searchInput.value.toLowerCase().trim();
        
        if (query) {
            const filtered = products.filter(product => 
                product.name.toLowerCase().includes(query) || 
                product.description.toLowerCase().includes(query) ||
                product.brand.toLowerCase().includes(query)
            );
            
            renderProducts(filtered);
            
            if (!document.getElementById('catalog-page').classList.contains('active')) {
                switchPage('catalog');
            }
            
            pageTitle.textContent = `Hasil pencarian: "${query}"`;
            pageSubtitle.textContent = `Ditemukan ${filtered.length} produk`;
        }
    }
    
    searchButton.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
});