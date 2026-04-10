# Supabase Setup Guide for Assaraab

## Step 1: Create Supabase Project
1. Go to https://supabase.com
2. Click "Start your project"
3. Sign up/Login with GitHub
4. Click "New Project"
5. Name: `assaraab`
6. Database Password: (set a strong password)
7. Region: Southeast Asia (Singapore) - closest to Bangladesh
8. Click "Create new project"
## Step 2: Create Tables and Admin Management

This guide now includes full admin panel functionality for managing products, orders, and media uploads.

Go to **SQL Editor** and run these queries:

```sql
-- Products table
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  name TEXT NOT NULL,
  description TEXT,
  price INTEGER NOT NULL,
  original_price INTEGER,
  image_url TEXT,
  video_url TEXT,
  category TEXT,
  stock INTEGER DEFAULT 0,
  active BOOLEAN DEFAULT TRUE
);

-- Orders table
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  district TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  total_price INTEGER NOT NULL,
  payment_method TEXT NOT NULL CHECK (payment_method IN ('bkash', 'nagad', 'cod')),
  transaction_id TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')),
  notes TEXT
);

-- Reviews table
CREATE TABLE reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  name TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL,
  approved BOOLEAN DEFAULT FALSE
);

-- Media uploads table
CREATE TABLE media (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  file_url TEXT NOT NULL,
  file_type TEXT NOT NULL CHECK (file_type IN ('image', 'video')),
  file_size INTEGER
);

-- Enable Row Level Security
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE media ENABLE ROW LEVEL SECURITY;


CREATE POLICY "Admin full access products" ON products USING (true);
CREATE POLICY "Admin full access orders" ON orders USING (true);
CREATE POLICY "Admin full access reviews" ON reviews USING (true);
CREATE POLICY "Admin full access media" ON media USING (true);


CREATE POLICY "Public read active products" ON products FOR SELECT USING (active = true);
CREATE POLICY "Anyone can insert orders" ON orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can insert reviews" ON reviews FOR INSERT WITH CHECK (true);
CREATE POLICY "Public read approved reviews" ON reviews FOR SELECT USING (approved = true);
```

**Admin Panel Features:**
- ✅ Add/Edit/Delete products with images and videos
- ✅ Upload media files (images and videos)
- ✅ Manage orders and update status
- ✅ Approve/reject customer reviews

Go to **SQL Editor** and run these queries:

```sql
-- Orders table
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  district TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  total_price INTEGER NOT NULL,
  payment_method TEXT NOT NULL CHECK (payment_method IN ('bkash', 'nagad', 'cod')),
  transaction_id TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')),
  notes TEXT
);

-- Reviews table
CREATE TABLE reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  name TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL,
  approved BOOLEAN DEFAULT FALSE
);

-- Enable Row Level Security
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Allow anyone to INSERT orders (customers placing orders)
CREATE POLICY "Anyone can insert orders" ON orders FOR INSERT WITH CHECK (true);

-- Allow anyone to INSERT reviews
CREATE POLICY "Anyone can insert reviews" ON reviews FOR INSERT WITH CHECK (true);

-- Allow reading approved reviews only for public
CREATE POLICY "Public can read approved reviews" ON reviews FOR SELECT USING (approved = true);

-- Allow reading all orders (for admin - in production use auth)
CREATE POLICY "Allow read orders" ON orders FOR SELECT USING (true);

-- Allow updating orders (for admin)
CREATE POLICY "Allow update orders" ON orders FOR UPDATE USING (true);

-- Allow updating reviews (for admin approval)
CREATE POLICY "Allow update reviews" ON reviews FOR UPDATE USING (true);
```

## Step 3: Get API Keys

1. Go to **Settings** → **API**
2. Copy:
   - **Project URL** (looks like: https://xxxxxxxxxxxx.supabase.co)
   - **anon/public** key

## Step 4: Add Environment Variables

Create a `.env.local` file in your project root:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## Step 5: Access Admin Panel

**Option 1 (Keyboard Shortcut):**
- Type the word `admin` on your keyboard while on the website
- Admin login popup will appear

**Option 2 (Hidden Click):**
- Click on the footer area 5 times
- Admin login popup will appear

**Admin Credentials:**
- Email: omahmud59@gmail.com
- Password: osama#50820

## Ads Optimization

This landing page is already optimized for Facebook/Google Ads:

✅ **Meta Tags** - OG title, description for social sharing
✅ **Fast Loading** - Optimized images, minimal JS
✅ **Mobile First** - 90%+ BD traffic is mobile
✅ **Clear CTA** - Orange "অর্ডার করুন" button prominent
✅ **Social Proof** - Reviews, ratings visible
✅ **Urgency** - Countdown timer, limited offer badge
✅ **Trust Signals** - bKash/Nagad logos, guarantee badges
✅ **Price Anchor** - Original ৳360 vs Offer ৳260

### Facebook Pixel (Optional)
Add to index.html head for tracking:
```html
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
...
fbq('init', 'YOUR_PIXEL_ID');
fbq('track', 'PageView');
</script>
```
