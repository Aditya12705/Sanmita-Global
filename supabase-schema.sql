-- Supabase Database Schema for Sanmita Globals
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Inquiries table
CREATE TABLE IF NOT EXISTS inquiries (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    interest TEXT,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'converted', 'closed')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Newsletter subscriptions table
CREATE TABLE IF NOT EXISTS newsletter (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    subscribed_at TIMESTAMPTZ DEFAULT NOW(),
    active BOOLEAN DEFAULT TRUE
);

-- Cart items table (for persistence)
CREATE TABLE IF NOT EXISTS cart_items (
    id TEXT PRIMARY KEY,
    items JSONB NOT NULL DEFAULT '[]',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Checkout requests table
CREATE TABLE IF NOT EXISTS checkout_requests (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    items JSONB NOT NULL,
    total INTEGER NOT NULL,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Products table (optional - for dynamic product management)
CREATE TABLE IF NOT EXISTS products (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('Nuts', 'Seeds', 'Spices', 'Seasoning')),
    price INTEGER NOT NULL,
    original_price INTEGER,
    image TEXT,
    description TEXT,
    active BOOLEAN DEFAULT TRUE,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed products table
INSERT INTO products (name, category, price, original_price, image, description, active, sort_order) VALUES
('Cashew W320', 'Nuts', 1125, 1400, 'E Commerce Images/Cashew 320/Bowl of Cashews on Wood and Marble.png', 'Premium grade whole white cashews (W320 count) with supreme crunch and creamy texture.', true, 1),
('Cashew W240', 'Nuts', 1175, 1470, 'E Commerce Images/Cashew 240/Bowl of Cashews with Green Leaves.png', 'Larger size gourmet cashews (W240 count), rich buttery flavor, perfect for gifting.', true, 2),
('Cashew W180', 'Nuts', 1325, 1650, 'E Commerce Images/Cashew 320/Ornate Golden Bowl of Cashews.png', 'Jumbo whole cashews (W180 count), extra large kernels, premium quality.', true, 3),
('Cashew Broken (WJH)', 'Nuts', 1200, 1500, 'E Commerce Images/Broken Cashew/Broken Cashew.webp', 'Broken cashew pieces (WJH grade), ideal for cooking, baking, and sweets.', true, 4),
('California Almonds', 'Nuts', 1150, 1440, 'E Commerce Images/Almonds/Almond Bowl with Fresh Leaves.png', 'Crunchy, vitamin-E rich premium raw almonds — ideal for daily nutrition.', true, 5),
('Pistachios', 'Nuts', 1450, 1800, 'E Commerce Images/Pistachios/Pistachio Bowl with Fresh Mint.png', 'Premium pistachio kernels, lightly salted, rich and buttery.', true, 6),
('Walnuts', 'Nuts', 950, 1190, 'E Commerce Images/Walnuts/Fresh Walnuts in Wooden Bowl.png', 'Crisp walnut halves, rich in Omega-3, ideal for snacking and baking.', true, 7),
('Raisins Round', 'Nuts', 550, 690, 'E Commerce Images/Round Raisins/Round Raisins.jpeg', 'Sweet, plump round raisins — perfect for snacking and desserts.', true, 8),
('Raisins Long', 'Nuts', 570, 710, 'E Commerce Images/Long Raisins/Long Raisins.jpeg', 'Premium long raisins, naturally sweet, great for baking and cooking.', true, 9),
('Peri Peri Cashew', 'Nuts', 1250, 1550, 'E Commerce Images/Peri Peri Cashew/Per Peri Cashew.webp', 'Cashews roasted with peri peri spices — tangy, spicy, and addictive.', true, 10),
('Black Pepper Cashew', 'Nuts', 1275, 1580, 'E Commerce Images/Black Pepper Cashew/Black Pepper Cashew.webp', 'Cashews coated with cracked black pepper — bold and savory.', true, 11),
('Chia Seeds', 'Seeds', 375, 470, 'E Commerce Images/Chia Seeds/Chia Seeds Pouch Product Display.png', 'High fiber superfood seeds for smoothies, puddings, and baking.', true, 12),
('Flax Seeds', 'Seeds', 175, 220, 'E Commerce Images/Flax Seeds/Flax Seeds.png', 'Rich in Omega-3 fatty acids and lignans — roasted for nutty flavor.', true, 13),
('Sunflower Seeds', 'Seeds', 300, 375, 'E Commerce Images/Sunflower Seeds/Sunflower Seeds in a Rustic Bowl.png', 'Dehulled sunflower kernels — great for snacking, salads, and breads.', true, 14),
('Pumpkin Seeds', 'Seeds', 835, 1040, 'E Commerce Images/Pumpkin Seeds/Rustic Bowl of Green Pepitas.png', 'Roasted pepitas packed with magnesium, zinc, and antioxidants.', true, 15),
('Watermelon Seeds', 'Seeds', 955, 1195, 'E Commerce Images/Watermelon Seeds/Watermelon Seed Pouch Product Display.png', 'Roasted watermelon seeds, crunchy snack rich in protein and minerals.', true, 16),
('White Sesame Seeds', 'Seeds', 265, 330, 'E Commerce Images/White Sesame Seeds/Sanmita Global White Sesame Seeds.png', 'Clean white sesame seeds for baking, tahini, and traditional sweets.', true, 17),
('Cumin Seeds (Jeera)', 'Seasoning', 400, 500, 'E Commerce Images/Cummin Seeds/Premium Cumin Jeera Packaging Display.png', 'Aromatic whole cumin seeds with robust earthy flavor — essential for tadka.', true, 18),
('Fennel Seeds (Saunf)', 'Seasoning', 300, 375, 'E Commerce Images/Feenel Seeds/Fennel Seeds Packaging with Nutrition Label.png', 'Sweet, refreshing mouth freshener and digestive aid — premium grade.', true, 19),
('Sesame Seeds (Til)', 'Seasoning', 265, 330, 'E Commerce Images/White Sesame Seeds/Sesame Seeds Pouch with Natural Garnish.png', 'Toasted white sesame seeds for baking, tahini, and traditional sweets.', true, 20),
('Fenugreek Seeds (Methi)', 'Seasoning', 160, 200, 'E Commerce Images/Methi Seeds/Golden Fenugreek Seeds in Rustic Still Life.png', 'Bitter-aromatic seeds for curries, pickles, and health remedies.', true, 21),
('Kachha Aam Candy', 'Seasoning', 280, 350, 'E Commerce Images/Kachha Aam Candy/Kachha Aam-1.jpg', 'Raw mango candy, tangy and sweet — a childhood favorite.', true, 22),
('Kaala Khatta Candy', 'Seasoning', 260, 325, 'E Commerce Images/Kaala Khatta Candy/kaala Khatta candy.jpeg', 'Black salt candy, digestive and refreshing.', true, 23),
('Mix Colorful Candy', 'Seasoning', 240, 300, 'E Commerce Images/Mix Colorful Candy/Mix Colorful Candy.jpeg', 'Assorted colorful candies for kids and gifting.', true, 24),
('Orange Candy', 'Seasoning', 250, 310, 'E Commerce Images/Orange Candy/Orange Front candy.jpeg', 'Orange-flavored candy, tangy and refreshing.', true, 25),
('Cloves Red (Lalpari)', 'Spices', 1375, 1720, 'E Commerce Images/Cloves/Premium Cloves Packaging Pouch.png', 'Premium red Lalpari cloves, strong aromatic, high oil content.', true, 26),
('Cloves Black', 'Spices', 1225, 1530, 'E Commerce Images/Cloves/Sanmita Global Clove Pouch Packaging.png', 'Black cloves with intense flavor, ideal for spice blends and biryanis.', true, 27),
('Green Cardamom 6-7mm', 'Spices', 3250, 4060, 'E Commerce Images/Cardamom/Premium Green Cardamom Nutrition Pouch.png', 'Small green cardamom pods, intense aroma for sweets and chai.', true, 28),
('Green Cardamom 7-8mm', 'Spices', 4560, 5700, 'E Commerce Images/Cardamom/Sanmita Global Long Cardamom Pouch (1).png', 'Bold green cardamom pods (7-8mm) with rich, complex aroma.', true, 29),
('Green Cardamom 8mm', 'Spices', 5015, 6270, 'E Commerce Images/Cardamom/Premium Green Cardamom Nutrition Pouch.png', 'Extra bold green cardamom (8mm), premium grade for gourmet use.', true, 30),
('Cinnamon Sticks (Roll)', 'Spices', 565, 705, 'E Commerce Images/Round Cinamom Sticks/Sanmita Global Cinnamon Sticks Pouch.png', 'Cassia cinnamon rolls, sweet woody flavor for curries and desserts.', true, 31),
('Ceylon Cinnamon', 'Spices', 320, 400, 'E Commerce Images/Long Cinamom Sticks/Sanmita Global Cinnamon Sticks Pouch (1).png', 'True Ceylon cinnamon quills — sweet, delicate fragrance, low coumarin.', true, 32),
('Black Pepper Whole', 'Spices', 975, 1220, 'E Commerce Images/Black Pepper/Black Peppercorn Pouch Product Display.png', 'Bold black peppercorns with sharp spicy bite — Tellicherry grade.', true, 33),
('Star Anise Golden', 'Spices', 640, 800, 'E Commerce Images/Star Anise/Star Anise Spice Pouch Label.png', 'Golden star anise, licorice flavor for biryanis and spice blends.', true, 34),
('Star Anise Black', 'Spices', 700, 875, 'E Commerce Images/Star Anise/Sanmita Global Star Anise Packaging.png', 'Black star anise, deeper flavor for slow-cooked dishes.', true, 35),
('Javitri (Mace)', 'Spices', 3315, 4145, 'E Commerce Images/Javitri/Sanmita Global Mace Javitri Pouch.png', 'Premium mace (nutmeg covering), delicate warm flavor for rich dishes.', true, 36),
('Jaifal (Nutmeg)', 'Spices', 1125, 1405, 'E Commerce Images/Nutmeg_Jayfal/Sanmita Global Nutmeg Pouch.png', 'Whole nutmeg, warm sweet spice for baking and savory dishes.', true, 37),
('Trail Mix', 'Spices', 860, 1075, 'E Commerce Images/Trail Mix/Trail Mix-1.webp', 'Healthy mix of nuts, seeds, and dried fruits — perfect snack.', true, 38);

-- Indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON inquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries(status);
CREATE INDEX IF NOT EXISTS idx_newsletter_email ON newsletter(email);
CREATE INDEX IF NOT EXISTS idx_checkout_created_at ON checkout_requests(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_active ON products(active);

-- Row Level Security (RLS) Policies
-- Enable RLS on all tables
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE checkout_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts for inquiries (contact form)
CREATE POLICY "Allow anonymous inquiry inserts" ON inquiries
    FOR INSERT TO anon WITH CHECK (true);

-- Allow anonymous inserts for newsletter
CREATE POLICY "Allow anonymous newsletter inserts" ON newsletter
    FOR INSERT TO anon WITH CHECK (true);

-- Allow anonymous inserts for checkout requests
CREATE POLICY "Allow anonymous checkout inserts" ON checkout_requests
    FOR INSERT TO anon WITH CHECK (true);

-- Allow anonymous read/write for cart_items (session-based)
CREATE POLICY "Allow anonymous cart read" ON cart_items
    FOR SELECT TO anon USING (true);

CREATE POLICY "Allow anonymous cart write" ON cart_items
    FOR ALL TO anon USING (true) WITH CHECK (true);

-- Allow public read for active products
CREATE POLICY "Allow public read active products" ON products
    FOR SELECT TO anon USING (active = true);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_inquiries_updated_at BEFORE UPDATE ON inquiries
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_checkout_updated_at BEFORE UPDATE ON checkout_requests
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_cart_updated_at BEFORE UPDATE ON cart_items
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();