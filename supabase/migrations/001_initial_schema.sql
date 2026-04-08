-- ============================================
-- Phocusplus Database Schema
-- ============================================

-- ── Products ──
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('peptide', 'blend', 'kit', 'accessory')),
  category TEXT NOT NULL,
  tagline TEXT,
  description TEXT,
  usage_instructions TEXT,
  dosage_recommendations TEXT,
  images TEXT[] DEFAULT '{}',
  badges TEXT[] DEFAULT '{}',
  meta_title TEXT,
  meta_description TEXT,
  meta_keywords TEXT[],
  featured BOOLEAN DEFAULT false,
  active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE product_variants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  sku TEXT UNIQUE NOT NULL,
  dosage TEXT NOT NULL,
  price INTEGER NOT NULL,
  compare_at_price INTEGER,
  inventory_count INTEGER DEFAULT 0,
  low_stock_threshold INTEGER DEFAULT 5,
  weight_oz NUMERIC DEFAULT 8,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE product_faq (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE product_benefits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT,
  research_urls TEXT[],
  sort_order INTEGER DEFAULT 0
);

-- ── COAs ──
CREATE TABLE coas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  batch_id TEXT NOT NULL,
  test_date DATE NOT NULL,
  lab_name TEXT NOT NULL DEFAULT 'Janoshik Analytical',
  purity NUMERIC(5,2),
  file_url TEXT NOT NULL,
  file_name TEXT,
  verified BOOLEAN DEFAULT false,
  verification_url TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'coming_soon', 'expired')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ── Customers ──
CREATE TABLE customer_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  first_name TEXT,
  last_name TEXT,
  phone TEXT,
  default_address_id UUID,
  loyalty_tier TEXT DEFAULT 'bronze' CHECK (loyalty_tier IN ('bronze', 'silver', 'gold', 'platinum')),
  loyalty_points INTEGER DEFAULT 0,
  total_spent INTEGER DEFAULT 0,
  order_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE customer_addresses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES customer_profiles(id) ON DELETE CASCADE,
  label TEXT DEFAULT 'Home',
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  address1 TEXT NOT NULL,
  address2 TEXT,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  zip TEXT NOT NULL,
  country TEXT DEFAULT 'US',
  is_default BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ── Orders ──
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number TEXT UNIQUE NOT NULL,
  customer_id UUID REFERENCES customer_profiles(id),
  customer_email TEXT NOT NULL,
  customer_phone TEXT,
  customer_first_name TEXT NOT NULL,
  customer_last_name TEXT NOT NULL,
  shipping_address1 TEXT NOT NULL,
  shipping_address2 TEXT,
  shipping_city TEXT NOT NULL,
  shipping_state TEXT NOT NULL,
  shipping_zip TEXT NOT NULL,
  shipping_country TEXT DEFAULT 'US',
  shipping_method TEXT DEFAULT 'standard',
  items JSONB NOT NULL DEFAULT '[]',
  subtotal INTEGER NOT NULL DEFAULT 0,
  discount_amount INTEGER DEFAULT 0,
  discount_code TEXT,
  shipping_cost INTEGER DEFAULT 0,
  tax_amount INTEGER DEFAULT 0,
  total INTEGER NOT NULL DEFAULT 0,
  stripe_payment_intent_id TEXT,
  stripe_charge_id TEXT,
  payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled')),
  tracking_code TEXT,
  carrier TEXT,
  carrier_service TEXT,
  label_url TEXT,
  shipment_id TEXT,
  shipped_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ,
  loyalty_points_earned INTEGER DEFAULT 0,
  loyalty_points_redeemed INTEGER DEFAULT 0,
  order_notes TEXT,
  internal_notes TEXT,
  referral_code TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- ── Loyalty ──
CREATE TABLE loyalty_tiers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  min_points INTEGER NOT NULL,
  points_multiplier NUMERIC DEFAULT 1.0,
  free_shipping BOOLEAN DEFAULT false,
  early_access BOOLEAN DEFAULT false,
  exclusive_products BOOLEAN DEFAULT false,
  birthday_bonus INTEGER DEFAULT 0,
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE loyalty_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES customer_profiles(id) ON DELETE CASCADE,
  order_id UUID REFERENCES orders(id),
  type TEXT NOT NULL CHECK (type IN ('earn', 'redeem', 'expire', 'adjust', 'bonus')),
  points INTEGER NOT NULL,
  description TEXT,
  balance_after INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ── Supporting ──
CREATE TABLE newsletter (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  source TEXT DEFAULT 'direct',
  active BOOLEAN DEFAULT true,
  subscribed_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE referrals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  customer_id UUID REFERENCES customer_profiles(id),
  clicks INTEGER DEFAULT 0,
  conversions INTEGER DEFAULT 0,
  reward_type TEXT DEFAULT 'percentage',
  reward_value NUMERIC DEFAULT 10,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE discount_codes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('percentage', 'fixed', 'loyalty_redemption')),
  value NUMERIC NOT NULL,
  min_order_amount INTEGER,
  max_uses INTEGER,
  uses_count INTEGER DEFAULT 0,
  active BOOLEAN DEFAULT true,
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ── Indexes ──
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_featured ON products(featured) WHERE featured = true;
CREATE INDEX idx_product_variants_product ON product_variants(product_id);
CREATE INDEX idx_coas_product ON coas(product_id);
CREATE INDEX idx_coas_batch ON coas(batch_id);
CREATE INDEX idx_orders_customer ON orders(customer_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_number ON orders(order_number);
CREATE INDEX idx_orders_created ON orders(created_at DESC);
CREATE INDEX idx_loyalty_tx_customer ON loyalty_transactions(customer_id);
CREATE INDEX idx_customer_addresses_customer ON customer_addresses(customer_id);

-- ── Seed Loyalty Tiers ──
INSERT INTO loyalty_tiers (id, name, min_points, points_multiplier, free_shipping, early_access, exclusive_products, birthday_bonus, sort_order) VALUES
  ('bronze', 'Bronze', 0, 1.0, false, false, false, 0, 0),
  ('silver', 'Silver', 1000, 1.5, true, false, false, 50, 1),
  ('gold', 'Gold', 5000, 2.0, true, true, false, 100, 2),
  ('platinum', 'Platinum', 15000, 3.0, true, true, true, 250, 3);
