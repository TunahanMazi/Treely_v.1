-- ═══════════════════════════════════════════
-- Treely — Supabase Database Schema
-- ═══════════════════════════════════════════

-- Enable RLS
ALTER DATABASE postgres SET "app.jwt_secret" TO 'your-jwt-secret';

-- ── Kullanıcı profili ──
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  username TEXT UNIQUE NOT NULL,
  full_name TEXT,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  xp INTEGER NOT NULL DEFAULT 0,
  level INTEGER NOT NULL DEFAULT 1,
  streak INTEGER NOT NULL DEFAULT 0,
  last_task_date DATE,
  delivery_address JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── Fiziksel ağaçlar ──
CREATE TABLE trees (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  location TEXT NOT NULL,
  total_capacity_kg INTEGER NOT NULL DEFAULT 120,
  available_capacity_kg INTEGER NOT NULL DEFAULT 120 CHECK (available_capacity_kg >= 0),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── Ağaç medya ──
CREATE TABLE tree_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tree_id UUID NOT NULL REFERENCES trees(id) ON DELETE CASCADE,
  season TEXT NOT NULL CHECK (season IN ('dormant', 'blossom', 'fruit', 'harvest')),
  url TEXT NOT NULL,
  media_type TEXT NOT NULL CHECK (media_type IN ('image', 'video')),
  uploaded_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── Paketler ──
CREATE TABLE packages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id),
  tree_id UUID NOT NULL REFERENCES trees(id),
  package_type TEXT NOT NULL CHECK (package_type IN ('15kg', '30kg', '45kg')),
  capacity_kg INTEGER NOT NULL CHECK (capacity_kg IN (15, 30, 45)),
  price_tl INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'cancelled', 'completed')),
  season_year INTEGER NOT NULL,
  shipment_status TEXT DEFAULT 'pending' CHECK (shipment_status IN ('pending', 'harvested', 'packaged', 'shipped', 'delivered')),
  tracking_number TEXT,
  estimated_delivery DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── Günlük görevler (tanım) ──
CREATE TABLE task_definitions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  xp_reward INTEGER NOT NULL DEFAULT 10,
  icon TEXT
);

-- ── Kullanıcı görev tamamlamaları ──
CREATE TABLE task_completions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id),
  task_id UUID NOT NULL REFERENCES task_definitions(id),
  completed_date DATE NOT NULL DEFAULT CURRENT_DATE,
  UNIQUE(user_id, task_id, completed_date)
);

-- ── Rozetler (tanım) ──
CREATE TABLE badge_definitions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT
);

-- ── Kullanıcı rozetleri ──
CREATE TABLE user_badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id),
  badge_key TEXT NOT NULL REFERENCES badge_definitions(key),
  awarded_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, badge_key)
);

-- ── Bildirimler ──
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id),
  type TEXT NOT NULL CHECK (type IN ('badge', 'level_up', 'harvest', 'friend_request', 'system')),
  title TEXT NOT NULL,
  body TEXT,
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── Arkadaşlık ilişkileri ──
CREATE TABLE friendships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  requester_id UUID NOT NULL REFERENCES profiles(id),
  addressee_id UUID NOT NULL REFERENCES profiles(id),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(requester_id, addressee_id)
);

-- ── Arkadaş sulama kayıtları ──
CREATE TABLE friend_waterings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID NOT NULL REFERENCES profiles(id),
  target_id UUID NOT NULL REFERENCES profiles(id),
  watered_date DATE NOT NULL DEFAULT CURRENT_DATE,
  UNIQUE(actor_id, target_id, watered_date)
);

-- ═══════════════════════════════════════════
-- RLS Policies
-- ═══════════════════════════════════════════

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE trees ENABLE ROW LEVEL SECURITY;
ALTER TABLE tree_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE task_definitions ENABLE ROW LEVEL SECURITY;
ALTER TABLE task_completions ENABLE ROW LEVEL SECURITY;
ALTER TABLE badge_definitions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE friendships ENABLE ROW LEVEL SECURITY;
ALTER TABLE friend_waterings ENABLE ROW LEVEL SECURITY;

-- Profiles: users can read all, update own
CREATE POLICY "profiles_select" ON profiles FOR SELECT USING (true);
CREATE POLICY "profiles_update" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "profiles_insert" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Trees: everyone can read, admin can modify
CREATE POLICY "trees_select" ON trees FOR SELECT USING (true);
CREATE POLICY "trees_admin" ON trees FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Tree media: everyone can read, admin can modify
CREATE POLICY "tree_media_select" ON tree_media FOR SELECT USING (true);
CREATE POLICY "tree_media_admin" ON tree_media FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Packages: users can read own, admin can read all
CREATE POLICY "packages_own" ON packages FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "packages_insert" ON packages FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "packages_update" ON packages FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "packages_admin" ON packages FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Task definitions: everyone can read
CREATE POLICY "task_defs_select" ON task_definitions FOR SELECT USING (true);

-- Task completions: users can read/write own
CREATE POLICY "task_comp_own" ON task_completions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "task_comp_insert" ON task_completions FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Badge definitions: everyone can read
CREATE POLICY "badge_defs_select" ON badge_definitions FOR SELECT USING (true);

-- User badges: users can read own and friends
CREATE POLICY "user_badges_select" ON user_badges FOR SELECT USING (true);
CREATE POLICY "user_badges_insert" ON user_badges FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Notifications: users can read/update own
CREATE POLICY "notif_own" ON notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "notif_update" ON notifications FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "notif_insert" ON notifications FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Friendships: participants can read
CREATE POLICY "friends_select" ON friendships FOR SELECT USING (
  auth.uid() = requester_id OR auth.uid() = addressee_id
);
CREATE POLICY "friends_insert" ON friendships FOR INSERT WITH CHECK (auth.uid() = requester_id);
CREATE POLICY "friends_update" ON friendships FOR UPDATE USING (
  auth.uid() = requester_id OR auth.uid() = addressee_id
);

-- Friend waterings: participants can read, actor can insert
CREATE POLICY "watering_select" ON friend_waterings FOR SELECT USING (
  auth.uid() = actor_id OR auth.uid() = target_id
);
CREATE POLICY "watering_insert" ON friend_waterings FOR INSERT WITH CHECK (auth.uid() = actor_id);

-- ═══════════════════════════════════════════
-- Seed Data: Task & Badge Definitions
-- ═══════════════════════════════════════════

INSERT INTO task_definitions (name, description, xp_reward, icon) VALUES
  ('Sulama', 'Ağacını sula ve büyümesine yardımcı ol', 10, '💧'),
  ('Budama', 'Dalları buda, sağlıklı büyümeyi destekle', 10, '✂️'),
  ('Zararlı Kontrolü', 'Zararlıları kontrol et ve ağacını koru', 10, '🐛'),
  ('Gübreleme', 'Toprağı gübrele, verimini artır', 10, '🌿');

INSERT INTO badge_definitions (key, name, description, icon) VALUES
  ('ilk_hasat', 'İlk Hasat', 'İlk hasatını tamamladın!', '🏆'),
  ('cicek_ustasi', 'Çiçek Ustası', 'Level 5''e ulaştın!', '🌸'),
  ('sadik_bahcivan', 'Sadık Bahçıvan', '30 gün arka arkaya görev tamamladın!', '🌟'),
  ('streak_7', '7 Gün Serisi', '7 gün üst üste aktif oldun!', '🔥'),
  ('streak_100', '100 Gün Serisi', '100 gün üst üste aktif oldun!', '💎');
