const defaultProducts = [
    { id: 1, name: "Cashew W320", category: "Nuts", price: 1125, originalPrice: 1400, image: "E Commerce Images/Cashew 320/Bowl of Cashews on Wood and Marble.png", images: ["E Commerce Images/Cashew 320/Bowl of Cashews on Wood and Marble.png","E Commerce Images/Cashew 320/Cashew-320.webp","E Commerce Images/Cashew 320/Cashew Nuts- 320.webp"], desc: "Premium grade whole white cashews (W320 count) with supreme crunch and creamy texture." },
    { id: 2, name: "Cashew W240", category: "Nuts", price: 1175, originalPrice: 1470, image: "E Commerce Images/Cashew 240/Bowl of Cashews with Green Leaves.png", images: ["E Commerce Images/Cashew 240/Bowl of Cashews with Green Leaves.png","E Commerce Images/Cashew 240/Cashew 240.png","E Commerce Images/Cashew 240/Cashew 240.webp"], desc: "Larger size gourmet cashews (W240 count), rich buttery flavor, perfect for gifting." },
    { id: 3, name: "Cashew W180", category: "Nuts", price: 1325, originalPrice: 1650, image: "E Commerce Images/Cashew 320/Ornate Golden Bowl of Cashews.png", images: ["E Commerce Images/Cashew 320/Ornate Golden Bowl of Cashews.png","E Commerce Images/Cashew 320/Cashew-320.webp"], desc: "Jumbo whole cashews (W180 count), extra large kernels, premium quality." },
    { id: 4, name: "Cashew Broken (WJH)", category: "Nuts", price: 1200, originalPrice: 1500, image: "E Commerce Images/Broken Cashew/Broken Cashew.webp", images: ["E Commerce Images/Broken Cashew/Broken Cashew.webp","E Commerce Images/Broken Cashew/Bowl of Creamy Cashews with Green Leaves.png"], desc: "Broken cashew pieces (WJH grade), ideal for cooking, baking, and sweets." },
    { id: 5, name: "California Almonds", category: "Nuts", price: 1150, originalPrice: 1440, image: "E Commerce Images/Almonds/Almond Bowl with Fresh Leaves.png", images: ["E Commerce Images/Almonds/Almond Bowl with Fresh Leaves.png","E Commerce Images/Almonds/California Almonds_.webp"], desc: "Crunchy, vitamin-E rich premium raw almonds — ideal for daily nutrition." },
    { id: 6, name: "Pistachios", category: "Nuts", price: 1450, originalPrice: 1800, image: "E Commerce Images/Pistachios/Pistachio Bowl with Fresh Mint.png", images: ["E Commerce Images/Pistachios/Pistachio Bowl with Fresh Mint.png","E Commerce Images/Pistachios/Wooden Bowl of Vibrant Pistachios.png"], desc: "Premium pistachio kernels, lightly salted, rich and buttery." },
    { id: 7, name: "Walnuts", category: "Nuts", price: 950, originalPrice: 1190, image: "E Commerce Images/Walnuts/Fresh Walnuts in Wooden Bowl.png", images: ["E Commerce Images/Walnuts/Fresh Walnuts in Wooden Bowl.png","E Commerce Images/Walnuts/Golden Walnuts in Wooden Bowl.png"], desc: "Crisp walnut halves, rich in Omega-3, ideal for snacking and baking." },
    { id: 8, name: "Raisins Round", category: "Nuts", price: 550, originalPrice: 690, image: "E Commerce Images/Round Raisins/Round Raisins.jpeg", images: ["E Commerce Images/Round Raisins/Round Raisins.jpeg","E Commerce Images/Round Raisins/Golden Raisins in Rustic Wooden Bowl.jpg"], desc: "Sweet, plump round raisins — perfect for snacking and desserts." },
    { id: 9, name: "Raisins Long", category: "Nuts", price: 570, originalPrice: 710, image: "E Commerce Images/Long Raisins/Long Raisins.jpeg", images: ["E Commerce Images/Long Raisins/Long Raisins.jpeg","E Commerce Images/Long Raisins/Golden Raisins in Wooden Bowl.jpeg"], desc: "Premium long raisins, naturally sweet, great for baking and cooking." },
    { id: 10, name: "Peri Peri Cashew", category: "Nuts", price: 1250, originalPrice: 1550, image: "E Commerce Images/Peri Peri Cashew/Per Peri Cashew.webp", images: ["E Commerce Images/Peri Peri Cashew/Per Peri Cashew.webp","E Commerce Images/Peri Peri Cashew/Roasted Cashews in Wooden Bowl.png"], desc: "Cashews roasted with peri peri spices — tangy, spicy, and addictive." },
    { id: 11, name: "Black Pepper Cashew", category: "Nuts", price: 1275, originalPrice: 1580, image: "E Commerce Images/Black Pepper Cashew/Black Pepper Cashew.webp", images: ["E Commerce Images/Black Pepper Cashew/Black Pepper Cashew.webp","E Commerce Images/Black Pepper Cashew/Pepper-Spiced Roasted Cashews.png"], desc: "Cashews coated with cracked black pepper — bold and savory." },
    { id: 12, name: "Chia Seeds", category: "Seeds", price: 375, originalPrice: 470, image: "E Commerce Images/Chia Seeds/Chia Seeds Pouch Product Display.png", images: ["E Commerce Images/Chia Seeds/Chia Seeds Pouch Product Display.png","E Commerce Images/Chia Seeds/Chia Raw Seeds Product Pouch.png"], desc: "High fiber superfood seeds for smoothies, puddings, and baking." },
    { id: 13, name: "Flax Seeds", category: "Seeds", price: 175, originalPrice: 220, image: "E Commerce Images/Flax Seeds/Flax Seeds.png", images: ["E Commerce Images/Flax Seeds/Flax Seeds.png","E Commerce Images/Flax Seeds/Rustic Flax Seed Still Life.png"], desc: "Rich in Omega-3 fatty acids and lignans — roasted for nutty flavor." },
    { id: 14, name: "Sunflower Seeds", category: "Seeds", price: 300, originalPrice: 375, image: "E Commerce Images/Sunflower Seeds/Sunflower Seeds in a Rustic Bowl.png", images: ["E Commerce Images/Sunflower Seeds/Sunflower Seeds in a Rustic Bowl.png","E Commerce Images/Sunflower Seeds/Sunflower Seeds Clear Pouch Product Photo.png"], desc: "Dehulled sunflower kernels — great for snacking, salads, and breads."},
    { id: 15, name: "Pumpkin Seeds", category: "Seeds", price: 835, originalPrice: 1040, image: "E Commerce Images/Pumpkin Seeds/Rustic Bowl of Green Pepitas.png", images: ["E Commerce Images/Pumpkin Seeds/Rustic Bowl of Green Pepitas.png","E Commerce Images/Pumpkin Seeds/Pumpkin Seeds on White Surface.png"], desc: "Roasted pepitas packed with magnesium, zinc, and antioxidants."},
    { id: 16, name: "Watermelon Seeds", category: "Seeds", price: 955, originalPrice: 1195, image: "E Commerce Images/Watermelon Seeds/Watermelon Seed Pouch Product Display.png", images: ["E Commerce Images/Watermelon Seeds/Watermelon Seed Pouch Product Display.png","E Commerce Images/Watermelon Seeds/Sanmita Global Watermelon Seeds Package.png"], desc: "Roasted watermelon seeds, crunchy snack rich in protein and minerals."},
    { id: 17, name: "White Sesame Seeds", category: "Seeds", price: 265, originalPrice: 330, image: "E Commerce Images/White Sesame Seeds/Sanmita Global White Sesame Seeds.png", images: ["E Commerce Images/White Sesame Seeds/Sanmita Global White Sesame Seeds.png","E Commerce Images/White Sesame Seeds/Sesame Seeds Pouch with Natural Garnish.png"], desc: "Clean white sesame seeds for baking, tahini, and traditional sweets."},
    { id: 18, name: "Cumin Seeds (Jeera)", category: "Seasoning", price: 400, originalPrice: 500, image: "E Commerce Images/Cummin Seeds/Premium Cumin Jeera Packaging Display.png", images: ["E Commerce Images/Cummin Seeds/Premium Cumin Jeera Packaging Display.png","E Commerce Images/Cummin Seeds/Sanmita Global Cumin Packet Back Label.png"], desc: "Aromatic whole cumin seeds with robust earthy flavor — essential for tadka."},
    { id: 19, name: "Fennel Seeds (Saunf)", category: "Seasoning", price: 300, originalPrice: 375, image: "E Commerce Images/Feenel Seeds/Fennel Seeds Packaging with Nutrition Label.png", images: ["E Commerce Images/Feenel Seeds/Fennel Seeds Packaging with Nutrition Label.png","E Commerce Images/Feenel Seeds/Fennel Seeds in Rustic Wooden Bowl.png"], desc: "Sweet, refreshing mouth freshener and digestive aid — premium grade."},
    { id: 20, name: "Sesame Seeds (Til)", category: "Seasoning", price: 265, originalPrice: 330, image: "E Commerce Images/White Sesame Seeds/Sesame Seeds Pouch with Natural Garnish.png", images: ["E Commerce Images/White Sesame Seeds/Sesame Seeds Pouch with Natural Garnish.png","E Commerce Images/White Sesame Seeds/Sanmita Global White Sesame Seeds.png"], desc: "Toasted white sesame seeds for baking, tahini, and traditional sweets."},
    { id: 21, name: "Fenugreek Seeds (Methi)", category: "Seasoning", price: 160, originalPrice: 200, image: "E Commerce Images/Methi Seeds/Golden Fenugreek Seeds in Rustic Still Life.png", images: ["E Commerce Images/Methi Seeds/Golden Fenugreek Seeds in Rustic Still Life.png","E Commerce Images/Methi Seeds/Fenugreek Seeds Packaging with Fresh Garnish.png"], desc: "Bitter-aromatic seeds for curries, pickles, and health remedies."},
    { id: 22, name: "Kachha Aam Candy", category: "Seasoning", price: 280, originalPrice: 350, image: "E Commerce Images/Kachha Aam Candy/Kachha Aam-1.jpg", images: ["E Commerce Images/Kachha Aam Candy/Kachha Aam-1.jpg","E Commerce Images/Kachha Aam Candy/Kacha Aam Candy.jpeg"], desc: "Raw mango candy, tangy and sweet — a childhood favorite."},
    { id: 23, name: "Kaala Khatta Candy", category: "Seasoning", price: 260, originalPrice: 325, image: "E Commerce Images/Kaala Khatta Candy/kaala Khatta candy.jpeg", images: ["E Commerce Images/Kaala Khatta Candy/kaala Khatta candy.jpeg","E Commerce Images/Kaala Khatta Candy/Sugar-Coated Charcoal Candies in Wooden Bowl.jpg"], desc: "Black salt candy, digestive and refreshing."},
    { id: 24, name: "Mix Colorful Candy", category: "Seasoning", price: 240, originalPrice: 300, image: "E Commerce Images/Mix Colorful Candy/Mix Colorful Candy.jpeg", images: ["E Commerce Images/Mix Colorful Candy/Mix Colorful Candy.jpeg","E Commerce Images/Mix Colorful Candy/Colorful Assorted Candy Pouch Packaging.jpg"], desc: "Assorted colorful candies for kids and gifting."},
    { id: 25, name: "Orange Candy", category: "Seasoning", price: 250, originalPrice: 310, image: "E Commerce Images/Orange Candy/Orange Front candy.jpeg", images: ["E Commerce Images/Orange Candy/Orange Front candy.jpeg","E Commerce Images/Orange Candy/Orangy Candy-1.jpg"], desc: "Orange-flavored candy, tangy and refreshing."},
    { id: 26, name: "Cloves Red (Lalpari)", category: "Spices", price: 1375, originalPrice: 1720, image: "E Commerce Images/Cloves/Premium Cloves Packaging Pouch.png", images: ["E Commerce Images/Cloves/Premium Cloves Packaging Pouch.png","E Commerce Images/Cloves/Sanmita Global Clove Pouch Packaging.png"], desc: "Premium red Lalpari cloves, strong aromatic, high oil content."},
    { id: 27, name: "Cloves Black", category: "Spices", price: 1225, originalPrice: 1530, image: "E Commerce Images/Cloves/Sanmita Global Clove Pouch Packaging.png", images: ["E Commerce Images/Cloves/Sanmita Global Clove Pouch Packaging.png","E Commerce Images/Cloves/Premium Cloves Packaging Pouch.png"], desc: "Black cloves with intense flavor, ideal for spice blends and biryanis."},
    { id: 28, name: "Green Cardamom 6-7mm", category: "Spices", price: 3250, originalPrice: 4060, image: "E Commerce Images/Cardamom/Premium Green Cardamom Nutrition Pouch.png", images: ["E Commerce Images/Cardamom/Premium Green Cardamom Nutrition Pouch.png","E Commerce Images/Cardamom/Sanmita Global Long Cardamom Pouch (1).png"], desc: "Small green cardamom pods, intense aroma for sweets and chai."},
    { id: 29, name: "Green Cardamom 7-8mm", category: "Spices", price: 4560, originalPrice: 5700, image: "E Commerce Images/Cardamom/Sanmita Global Long Cardamom Pouch (1).png", images: ["E Commerce Images/Cardamom/Sanmita Global Long Cardamom Pouch (1).png","E Commerce Images/Cardamom/Premium Green Cardamom Nutrition Pouch.png"], desc: "Bold green cardamom pods (7-8mm) with rich, complex aroma."},
    { id: 30, name: "Green Cardamom 8mm", category: "Spices", price: 5015, originalPrice: 6270, image: "E Commerce Images/Cardamom/Premium Green Cardamom Nutrition Pouch.png", images: ["E Commerce Images/Cardamom/Premium Green Cardamom Nutrition Pouch.png"], desc: "Extra bold green cardamom (8mm), premium grade for gourmet use."},
    { id: 31, name: "Cinnamon Sticks (Roll)", category: "Spices", price: 565, originalPrice: 705, image: "E Commerce Images/Round Cinamom Sticks/Sanmita Global Cinnamon Sticks Pouch.png", images: ["E Commerce Images/Round Cinamom Sticks/Sanmita Global Cinnamon Sticks Pouch.png","E Commerce Images/Round Cinamom Sticks/Cinnamon Nutrition Pouch with Spices.png"], desc: "Cassia cinnamon rolls, sweet woody flavor for curries and desserts."},
    { id: 32, name: "Ceylon Cinnamon", category: "Spices", price: 320, originalPrice: 400, image: "E Commerce Images/Long Cinamom Sticks/Sanmita Global Cinnamon Sticks Pouch (1).png", images: ["E Commerce Images/Long Cinamom Sticks/Sanmita Global Cinnamon Sticks Pouch (1).png","E Commerce Images/Round Cinamom Sticks/Sanmita Global Cinnamon Sticks Pouch.png"], desc: "True Ceylon cinnamon quills — sweet, delicate fragrance, low coumarin."},
    { id: 33, name: "Black Pepper Whole", category: "Spices", price: 975, originalPrice: 1220, image: "E Commerce Images/Black Pepper/Black Peppercorn Pouch Product Display.png", images: ["E Commerce Images/Black Pepper/Black Peppercorn Pouch Product Display.png","E Commerce Images/Black Pepper/Sanmita Global Black Pepper Packaging.png"], desc: "Bold black peppercorns with sharp spicy bite — Tellicherry grade."},
    { id: 34, name: "Star Anise Golden", category: "Spices", price: 640, originalPrice: 800, image: "E Commerce Images/Star Anise/Star Anise Spice Pouch Label.png", images: ["E Commerce Images/Star Anise/Star Anise Spice Pouch Label.png","E Commerce Images/Star Anise/Sanmita Global Star Anise Packaging.png"], desc: "Golden star anise, licorice flavor for biryanis and spice blends."},
    { id: 35, name: "Star Anise Black", category: "Spices", price: 700, originalPrice: 875, image: "E Commerce Images/Star Anise/Sanmita Global Star Anise Packaging.png", images: ["E Commerce Images/Star Anise/Sanmita Global Star Anise Packaging.png","E Commerce Images/Star Anise/Star Anise Spice Pouch Label.png"], desc: "Black star anise, deeper flavor for slow-cooked dishes."},
    { id: 36, name: "Javitri (Mace)", category: "Spices", price: 3315, originalPrice: 4145, image: "E Commerce Images/Javitri/Sanmita Global Mace Javitri Pouch.png", images: ["E Commerce Images/Javitri/Sanmita Global Mace Javitri Pouch.png","E Commerce Images/Javitri/Silver Mace Spice Pouch Back Label.png"], desc: "Premium mace (nutmeg covering), delicate warm flavor for rich dishes."},
    { id: 37, name: "Jaifal (Nutmeg)", category: "Spices", price: 1125, originalPrice: 1405, image: "E Commerce Images/Nutmeg_Jayfal/Sanmita Global Nutmeg Pouch.png", images: ["E Commerce Images/Nutmeg_Jayfal/Sanmita Global Nutmeg Pouch.png","E Commerce Images/Nutmeg_Jayfal/Nutmeg Spice Pouch with Whole Nutmegs.png"], desc: "Whole nutmeg, warm sweet spice for baking and savory dishes."},
    { id: 38, name: "Trail Mix", category: "Spices", price: 860, originalPrice: 1075, image: "E Commerce Images/Trail Mix/Trail Mix-1.webp", images: ["E Commerce Images/Trail Mix/Trail Mix-1.webp","E Commerce Images/Trail Mix/Trail Mix-2.webp","E Commerce Images/Trail Mix/Trail Mix Whole_.webp"], desc: "Healthy mix of nuts, seeds, and dried fruits — perfect snack."}
];

function productImageUrl(src) {
    if (!src) return '/Logo.png';
    const value = String(src).trim();
    if (!value) return '/Logo.png';
    if (/^(https?:)?\/\//i.test(value) || value.startsWith('data:') || value.startsWith('blob:')) return value;
    return '/' + encodeURI(value.replace(/^\/+/, ''));
}

function loadStoredProducts() {
    let stored = [];
    try {
        const parsed = JSON.parse(localStorage.getItem('sanmita_products') || '[]');
        if (Array.isArray(parsed)) stored = parsed;
    } catch (error) {
        console.warn('Could not read saved products, using defaults.', error);
    }

    if (!stored.length) return defaultProducts;

    return stored.map((item) => {
        const fallback = defaultProducts.find((product) => String(product.id) === String(item.id));
        const rawPrice = Number(item.price);
        const price = Number.isFinite(rawPrice) && rawPrice > 0 ? rawPrice : (fallback ? fallback.price : 0);
        const rawOriginal = Number(item.originalPrice);
        const originalPrice = Number.isFinite(rawOriginal) && rawOriginal > price ? rawOriginal : Math.round(price * 1.25);
        const savedImages = Array.isArray(item.images) ? item.images.filter(Boolean) : [];
        if (!savedImages.length && item.image) savedImages.push(item.image);
        if (!savedImages.length && fallback) savedImages.push(...(fallback.images || [fallback.image]));

        return {
            ...fallback,
            ...item,
            id: Number.isFinite(Number(item.id)) ? Number(item.id) : item.id,
            price,
            originalPrice,
            image: item.image || savedImages[0] || (fallback ? fallback.image : ''),
            images: savedImages,
            desc: item.desc || (fallback ? fallback.desc : '')
        };
    });
}

let products = loadStoredProducts();

let cart = [];
let lastFocused = null;
let toastTimer = null;
let supabaseReady = false;
let mobileShowAll = false;
let mobilePreviewItems = [];
let isMobileView = false;

const formatINR = (value) => "₹" + Number(value).toLocaleString("en-IN");

async function waitForSupabase() {
    while (!supabaseReady) {
        await new Promise(resolve => setTimeout(resolve, 100));
    }
}

async function saveInquiry(data) {
    try {
        await waitForSupabase();
        const { error } = await window.supabaseClient.from('inquiries').insert([{
            name: data.name,
            phone: data.phone,
            email: data.email,
            interest: data.interest,
            message: data.message,
            created_at: new Date().toISOString()
        }]);
        if (error) throw error;
        return true;
    } catch (err) {
        console.error('Error saving inquiry:', err);
        return false;
    }
}

async function saveNewsletter(email) {
    try {
        await waitForSupabase();
        const { error } = await window.supabaseClient.from('newsletter').insert([{
            email: email,
            created_at: new Date().toISOString()
        }]);
        if (error) throw error;
        return true;
    } catch (err) {
        console.error('Error saving newsletter:', err);
        return false;
    }
}

function saveCart(cartData) {
    if (window.SanmitaCart) {
        window.SanmitaCart.saveCart(cartData);
    }
}

async function loadCart() {
    if (window.SanmitaCart) {
        return window.SanmitaCart.loadForCurrentUser();
    }
    return [];
}

function getRandomItems(arr, count) {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

function renderProducts(filter = "All") {
    const grid = document.getElementById("product-grid");
    const count = document.getElementById("product-count");
    const filtered = filter === "All" ? products : products.filter((product) => product.category === filter);
    const labels = {
        All: "pantry staples",
        Nuts: "nut products",
        Seeds: "seed products",
        Spices: "spice products",
        Seasoning: "seasoning products"
    };
    const positions = ["50% 42%", "50% 55%", "42% 50%", "58% 46%", "50% 62%"];

    isMobileView = window.innerWidth < 700;
    const previewCount = isMobileView ? 4 : 8;
    const showPreview = filter === "All" && !mobileShowAll;

    let displayItems = filtered;
    if (showPreview) {
        if (mobilePreviewItems.length === 0) {
            mobilePreviewItems = getRandomItems(filtered, previewCount);
        }
        displayItems = mobilePreviewItems;
    } else {
        mobilePreviewItems = [];
    }

    if (count) {
        if (showPreview) {
            count.textContent = `Showing ${displayItems.length} of ${filtered.length} ${labels[filter] || "products"} ${isMobileView ? "— tap a filter to see all" : "— click \"View all\" to see all"}`;
        } else {
            count.textContent = `Showing ${filtered.length} of ${products.length} ${labels[filter] || "products"}`;
        }
    }

    if (!grid) {
        return;
    }

    grid.innerHTML = displayItems.map((product, index) => {
        const position = positions[(product.id - 1) % positions.length];
        const number = String(product.id).padStart(2, "0");
        const saving = product.originalPrice - product.price;

        return `
            <article class="product-card" style="--delay: ${index * 35}ms" onclick="location.href='/product/${product.id}'">
                <div class="product-media">
                    <img src="${productImageUrl(product.image)}" alt="${product.name}" loading="eager" decoding="async" style="object-position: ${position}" onerror="this.onerror=null;this.src='/Logo.png'">
                    <span class="product-cat">${product.category}</span>
                    <span class="product-no">${number}</span>
                    <button type="button" class="quick-add" onclick="event.stopPropagation(); addToCart(${product.id})" aria-label="Add ${product.name} to basket">
                        <svg class="icon" aria-hidden="true"><use href="#i-plus"></use></svg>
                    </button>
                </div>
                <div class="product-body">
                    <div class="product-topline">
                        <span>1 kg pack</span>
                        <span class="product-save">Save ${formatINR(saving)}</span>
                    </div>
                    <h3>${product.name}</h3>
                    <p class="product-desc">${product.desc}</p>
                    <div class="product-bottom">
                        <div class="price">
                            <strong>${formatINR(product.price)}</strong>
                            <span>/ kg</span>
                            <s>${formatINR(product.originalPrice)}</s>
                        </div>
                        <button type="button" class="add-btn" onclick="event.stopPropagation(); addToCart(${product.id})">
                            Add
                            <svg class="icon" aria-hidden="true"><use href="#i-plus"></use></svg>
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join("");

    if (showPreview) {
        const showAllBtn = document.createElement("button");
        showAllBtn.type = "button";
        showAllBtn.className = "show-all-btn";
        showAllBtn.innerHTML = `
            <span>View all ${filtered.length} pantry staples</span>
            <svg class="icon" aria-hidden="true"><use href="#i-arrow-up"></use></svg>
        `;
        showAllBtn.onclick = () => {
            mobileShowAll = true;
            renderProducts("All");
        };
        grid.appendChild(showAllBtn);
    }
}

function filterCategory(category) {
    document.querySelectorAll(".filter-pill").forEach((button) => {
        const active = button.dataset.category === category;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    if (isMobileView) {
        mobileShowAll = true;
    }
    renderProducts(category);
}

function addToCart(id) {
    const product = products.find((item) => Number(item.id) === Number(id));
    if (!product) {
        return;
    }
    const weight = '1kg';
    const lineId = `${product.id}:${weight}`;
    const existing = cart.find((item) => (item.lineId || `${item.id}:${item.weight || '1kg'}`) === lineId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, productId: product.id, weight, lineId, qty: 1 });
    }
    updateCartUI();
    saveCart(cart);
    const badge = document.getElementById("cart-badge");
    if (badge) {
        badge.classList.remove("pop");
        void badge.offsetWidth;
        badge.classList.add("pop");
    }
    showCartPopup(product, weight, 1, product.price, product.image);
}

let popupTimer = null;
function showCartPopup(product, weight, qty, price, image) {
    let popup = document.getElementById("cart-popup");
    if (!popup) {
        popup = document.createElement("div");
        popup.id = "cart-popup";
        popup.className = "cart-popup";
        document.body.appendChild(popup);
    }
    popup.innerHTML = `
        <div class="cart-popup-top">
            <div style="display:flex; align-items:center; gap:12px;">
                <img src="${productImageUrl(image || product.image)}" alt="" style="width:48px;height:48px;border-radius:8px;object-fit:cover;background:#fff;">
                <div>
                    <span style="font-size:10px;text-transform:uppercase;letter-spacing:0.1em;color:var(--amber);font-weight:700;">Added to basket</span>
                    <h4 style="font-size:13px;font-weight:600;color:var(--cream);margin:2px 0;">${product.name}</h4>
                    <p style="font-size:11px;color:rgba(247,241,230,0.7);margin:0;">${weight} · ${formatINR(price * qty)}</p>
                </div>
            </div>
            <button type="button" class="cart-popup-close" onclick="hideCartPopup()" aria-label="Close">×</button>
        </div>
        <button type="button" style="width:100%; margin-top:12px; padding:10px; font-size:12px; font-weight:600; background:var(--amber); color:var(--ink); border:none; border-radius:8px; cursor:pointer;" onclick="toggleCart(true); hideCartPopup();">View basket &amp; checkout</button>
    `;
    popup.classList.add("is-visible");
    window.clearTimeout(popupTimer);
    popupTimer = window.setTimeout(() => hideCartPopup(), 5000);
}

function hideCartPopup() {
    const popup = document.getElementById("cart-popup");
    if (popup) {
        popup.classList.remove("is-visible");
    }
}

function changeQty(lineKey, delta) {
    const key = decodeURIComponent(String(lineKey));
    const item = cart.find((entry) => String(entry.lineId || `${entry.id}:${entry.weight || '1kg'}`) === key);
    if (!item) {
        return;
    }
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter((entry) => String(entry.lineId || `${entry.id}:${entry.weight || '1kg'}`) !== key);
    }
    updateCartUI();
    saveCart(cart);
}

function removeFromCart(lineKey) {
    const key = decodeURIComponent(String(lineKey));
    cart = cart.filter((item) => String(item.lineId || `${item.id}:${item.weight || '1kg'}`) !== key);
    updateCartUI();
    saveCart(cart);
}

function updateCartUI() {
    const badge = document.getElementById("cart-badge");
    const items = document.getElementById("cart-items");
    const total = document.getElementById("cart-total");
    const floatBtn = document.getElementById("cart-float");
    const floatCount = document.getElementById("cart-float-count");

    if (!items || !total) {
        return;
    }

    const count = cart.reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
    if (badge) {
        badge.textContent = count;
    }
    if (floatCount) {
        floatCount.textContent = count;
    }
    if (floatBtn) {
        floatBtn.classList.toggle("is-visible", count > 0);
    }

    if (!cart.length) {
        items.innerHTML = `
            <div class="cart-empty">
                <svg class="icon" aria-hidden="true"><use href="#i-bag"></use></svg>
                <h3>Your basket is empty</h3>
                <p>Start with a collection or browse the full pantry.</p>
                <a href="#products" class="btn btn--ink" onclick="toggleCart(false)">Browse the pantry</a>
            </div>
        `;
        total.textContent = formatINR(0);
        return;
    }

    items.innerHTML = cart.map((item) => {
        const lineKey = encodeURIComponent(item.lineId || `${item.id}:${item.weight || '1kg'}`);
        const weight = item.weight || '1kg';
        return `
        <div class="cart-item">
            <img src="${productImageUrl(item.image)}" alt="${item.name}" loading="lazy" onerror="this.onerror=null;this.src='/Logo.png'">
            <div class="cart-item-body">
                <div class="cart-item-top">
                    <h3>${item.name}</h3>
                    <button type="button" class="cart-remove" onclick="removeFromCart('${lineKey}')" aria-label="Remove ${item.name}">
                        <svg class="icon" aria-hidden="true"><use href="#i-trash"></use></svg>
                    </button>
                </div>
                <div class="cart-item-bottom">
                    <div class="qty">
                        <button type="button" onclick="changeQty('${lineKey}', -1)" aria-label="Decrease ${item.name} quantity">
                            <svg class="icon" aria-hidden="true"><use href="#i-minus"></use></svg>
                        </button>
                        <span>${item.qty}</span>
                        <button type="button" onclick="changeQty('${lineKey}', 1)" aria-label="Increase ${item.name} quantity">
                            <svg class="icon" aria-hidden="true"><use href="#i-plus"></use></svg>
                        </button>
                    </div>
                    <div>
                        <div class="cart-item-price">${formatINR(item.price)} × ${item.qty} ${weight} pack</div>
                        <strong>${formatINR(item.price * item.qty)}</strong>
                    </div>
                </div>
            </div>
        </div>
    `;
    }).join("");

    total.textContent = formatINR(cart.reduce((sum, item) => sum + item.price * item.qty, 0));
}

function toggleCart(force) {
    const drawer = document.getElementById("cart-drawer");
    if (!drawer) {
        return;
    }
    const isOpen = drawer.classList.contains("is-open");
    const shouldOpen = typeof force === "boolean" ? force : !isOpen;

    if (shouldOpen && !isOpen) {
        lastFocused = document.activeElement;
    }

    drawer.classList.toggle("is-open", shouldOpen);
    drawer.setAttribute("aria-hidden", shouldOpen ? "false" : "true");
    document.body.classList.toggle("no-scroll", shouldOpen);

    const floatBtn = document.getElementById("cart-float");
    if (floatBtn) {
        floatBtn.classList.toggle("is-visible", !shouldOpen && cart.length > 0);
    }

    if (shouldOpen) {
        window.setTimeout(() => document.getElementById("cart-close")?.focus(), 80);
    } else if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
    }
}

function checkoutCart() {
    if (!cart.length) {
        showToast("Your basket is empty. Add something first.");
        return;
    }
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const totalEl = document.getElementById("co-modal-total");
    if (totalEl) totalEl.textContent = formatINR(total);
    updateCheckoutAuthUI();
    toggleCart(false);
    toggleCheckoutModal(true);
}

function toggleCheckoutModal(force) {
    const modal = document.getElementById("checkout-modal");
    if (!modal) return;
    const isOpen = modal.classList.contains("is-open");
    const shouldOpen = typeof force === "boolean" ? force : !isOpen;
    modal.classList.toggle("is-open", shouldOpen);
    modal.setAttribute("aria-hidden", shouldOpen ? "false" : "true");
    document.body.classList.toggle("no-scroll", shouldOpen);
}

function checkoutRedirectUrl() {
    const current = window.location.pathname + window.location.search;
    const base = current.includes('?') ? current : `${current}?`;
    return `${base}${base.endsWith('?') ? '' : '&'}checkout=1`;
}

function updateCheckoutAuthUI() {
    const gate = document.getElementById("checkout-gate");
    const form = document.getElementById("checkout-form");
    if (!gate || !form) return;
    const user = window.SanmitaAuth && window.SanmitaAuth.user;
    gate.hidden = Boolean(user);
    form.querySelectorAll('.form-group, .checkout-total-row, button[type="submit"]').forEach((element) => {
        element.hidden = !user;
    });

    const redirect = encodeURIComponent(checkoutRedirectUrl());
    const loginLink = document.getElementById("checkout-login-link");
    const signupLink = document.getElementById("checkout-signup-link");
    if (loginLink) loginLink.href = `/login?redirect=${redirect}`;
    if (signupLink) signupLink.href = `/login?redirect=${redirect}&mode=signup`;
    if (!user) return;

    const meta = user.user_metadata || {};
    const nameInput = document.getElementById("co-name");
    const phoneInput = document.getElementById("co-phone");
    if (nameInput && !nameInput.value) nameInput.value = meta.full_name || meta.name || '';
    if (phoneInput && !phoneInput.value) phoneInput.value = meta.phone || '';
}

async function startCheckoutGoogleAuth() {
    const target = checkoutRedirectUrl();
    try {
        sessionStorage.setItem('sanmita_oauth_redirect', target);
        await window.SanmitaAuth.signInWithGoogle(`${window.location.origin}/login?redirect=${encodeURIComponent(target)}`);
    } catch (error) {
        showToast('Google sign in is not available right now.');
    }
}

async function submitCheckoutOrder(event) {
    event.preventDefault();
    const user = window.SanmitaAuth && window.SanmitaAuth.user;
    if (!user) {
        updateCheckoutAuthUI();
        showToast('Please sign in or create an account to checkout.');
        return;
    }
    const name = document.getElementById("co-name").value.trim();
    const phone = document.getElementById("co-phone").value.trim();
    const address = document.getElementById("co-address").value.trim();
    const fulfillment = document.getElementById("co-fulfillment").value;
    const payment = document.getElementById("co-payment").value;

    if (!name || !phone || !address) {
        alert("Please fill in all required checkout fields.");
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const orderData = {
        user_id: user.id,
        name,
        phone,
        address,
        fulfillment,
        payment_method: payment,
        items: cart,
        total,
        status: 'pending',
        created_at: new Date().toISOString()
    };

    if (payment === 'razorpay') {
        if (!window.SanmitaPayments) {
            showToast('Online payment is still loading. Please try again.');
            return;
        }
        const submitButton = document.querySelector('#checkout-form button[type="submit"]');
        const originalButtonHtml = submitButton ? submitButton.innerHTML : '';
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = 'Opening payment...';
        }
        try {
            const result = await window.SanmitaPayments.start({
                amount: Math.round(total * 100),
                currency: 'INR',
                receipt: `order_${Date.now()}`,
                description: `Pantry Order (${cart.length} items)`,
                prefill: { name, email: user.email || '', phone },
                notes: { customer_name: name, customer_phone: phone },
            });
            orderData.payment_id = result.payment.razorpay_payment_id;
            orderData.status = 'confirmed';
            await finalizeOrder(orderData);
        } catch (error) {
            if (error.code === 'PAYMENT_CANCELLED') {
                showToast('Payment cancelled. Your order was not placed.');
            } else if (error.code === 'PAYMENT_FAILED') {
                showToast(error.message || 'Payment failed. Please try again.');
            } else if (error.code === 'PAYMENT_VERIFICATION_FAILED') {
                const paymentId = error.payment?.razorpay_payment_id || '';
                showToast(`Payment could not be verified${paymentId ? ` (${paymentId})` : ''}. Please contact support.`);
            } else {
                showToast(error.message || 'Could not start online payment.');
            }
            console.error('Razorpay checkout error:', error);
        } finally {
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.innerHTML = originalButtonHtml;
            }
        }
        return;
    }

    finalizeOrder(orderData);
}

async function finalizeOrder(orderData) {
    const user = window.SanmitaAuth && window.SanmitaAuth.user;
    if (!user) {
        showToast('Please sign in to place your order.');
        return;
    }
    try {
        await waitForSupabase();
        const { error } = await window.supabaseClient.from('orders').insert([orderData]);
        if (error) throw error;
    } catch (err) {
        console.warn('Order save notice:', err);
        showToast('We could not save the order. Please try again.');
        return;
    }
    showToast(`Order placed successfully! We will call ${orderData.phone} to confirm.`);
    cart = [];
    if (window.SanmitaCart) window.SanmitaCart.clearCart();
    updateCartUI();
    toggleCheckoutModal(false);
}

async function handleEnquiry(event) {
    event.preventDefault();
    const form = event.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending...';

    const data = {
        name: form.querySelector("[name='name']")?.value.trim(),
        phone: form.querySelector("[name='phone']")?.value.trim(),
        email: form.querySelector("[name='email']")?.value.trim(),
        interest: form.querySelector("[name='interest']")?.value,
        message: form.querySelector("[name='message']")?.value.trim()
    };

    try {
        const res = await fetch('/api/enquiry', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (res.ok) {
            showToast(`Thank you${data.name ? ", " + data.name : ""}. We will be in touch within one working day.`);
            form.reset();
        } else {
            const err = await res.json();
            showToast(err.error || 'Failed to send. Please try again.');
        }
    } catch (err) {
        console.error('Enquiry error:', err);
        showToast('Failed to send. Please try again.');
    }

    submitBtn.disabled = false;
    submitBtn.innerHTML = originalText;
}

async function handleFooterNewsletter(event) {
    event.preventDefault();
    const form = event.target;
    const email = form.querySelector("input[type='email']")?.value.trim();
    if (!email) {
        return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>';

    const saved = await saveNewsletter(email);

    if (saved) {
        showToast("You are on the pantry list. We will keep it short.");
    } else {
        showToast("Subscribed! Check your inbox soon.");
    }

    form.reset();
    submitBtn.disabled = false;
    submitBtn.innerHTML = originalHTML;
}

function toggleMenu(force) {
    const menu = document.getElementById("mobile-menu");
    const button = document.getElementById("menu-toggle");
    const label = document.getElementById("menu-label");
    if (!menu || !button) {
        return;
    }
    const isOpen = menu.classList.contains("is-open");
    const shouldOpen = typeof force === "boolean" ? force : !isOpen;
    menu.classList.toggle("is-open", shouldOpen);
    button.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
    if (label) {
        label.textContent = shouldOpen ? "Close" : "Menu";
    }
}

function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) {
        return;
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") {
        return;
    }
    const cartDrawer = document.getElementById("cart-drawer");
    if (cartDrawer?.classList.contains("is-open")) {
        toggleCart(false);
        return;
    }
    if (document.getElementById("mobile-menu")?.classList.contains("is-open")) {
        toggleMenu(false);
    }
});

document.querySelectorAll("#mobile-menu a").forEach((link) => {
    link.addEventListener("click", () => toggleMenu(false));
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 920) {
        toggleMenu(false);
    }
    if (window.innerWidth >= 700 && mobileShowAll) {
        mobileShowAll = false;
        mobilePreviewItems = [];
        const activeFilter = document.querySelector(".filter-pill.is-active")?.dataset.category || "All";
        renderProducts(activeFilter);
    }
});

window.addEventListener("scroll", () => {
    document.getElementById("site-header")?.classList.toggle("is-scrolled", window.scrollY > 16);
}, { passive: true });

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    revealItems.forEach((item) => revealObserver.observe(item));
} else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
}

document.getElementById("year").textContent = new Date().getFullYear();

async function init() {
    if (typeof window.supabaseClient !== 'undefined' && window.supabaseClient) {
        supabaseReady = true;
    } else {
        let attempts = 0;
        while (!supabaseReady && attempts < 50) {
            await new Promise(resolve => setTimeout(resolve, 100));
            if (typeof window.supabaseClient !== 'undefined' && window.supabaseClient) {
                supabaseReady = true;
                break;
            }
            attempts++;
        }
    }

    if (window.SanmitaAuth) {
        await window.SanmitaAuth.ready;
    }

    products = loadStoredProducts();
    cart = window.SanmitaCart ? await window.SanmitaCart.loadForCurrentUser() : [];

    renderProducts("All");
    updateCartUI();
    updateCheckoutAuthUI();

    window.addEventListener('sanmita:cart', () => {
        if (!window.SanmitaCart) return;
        cart = window.SanmitaCart.getCart();
        updateCartUI();
    });

    window.addEventListener('sanmita:auth', () => {
        if (!window.SanmitaCart) return;
        cart = window.SanmitaCart.getCart();
        updateCartUI();
        updateCheckoutAuthUI();
    });

    const params = new URLSearchParams(window.location.search);
    if (params.get('checkout') === '1' && window.SanmitaAuth && window.SanmitaAuth.user) {
        const cleanUrl = new URL(window.location.href);
        cleanUrl.searchParams.delete('checkout');
        window.history.replaceState({}, '', cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);
        window.setTimeout(() => checkoutCart(), 350);
    }

    const enquiryForm = document.getElementById("enquiry-form-el");
    if (enquiryForm) {
        enquiryForm.addEventListener("submit", handleEnquiry);
    }
}

init();