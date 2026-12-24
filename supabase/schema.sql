-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================
-- USERS & PROFILES TABLES
-- ============================================

-- Users table (extends Supabase auth.users)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT,
  avatar_url TEXT,
  phone TEXT,
  phone_verified BOOLEAN DEFAULT FALSE,
  role TEXT DEFAULT 'member', -- 'member', 'admin', 'moderator'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Matrimony profiles
CREATE TABLE public.matrimony_profiles (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  profile_for TEXT NOT NULL CHECK (profile_for IN ('self', 'son', 'daughter', 'brother', 'sister', 'relative')),
  full_name TEXT NOT NULL,
  gender TEXT NOT NULL CHECK (gender IN ('male', 'female', 'other')),
  date_of_birth DATE NOT NULL,
  height_cm INTEGER NOT NULL,
  marital_status TEXT NOT NULL CHECK (marital_status IN ('never_married', 'divorced', 'widowed', 'annulled')),
  religion TEXT NOT NULL,
  community TEXT NOT NULL,
  caste TEXT,
  mother_tongue TEXT NOT NULL,
  diet TEXT NOT NULL CHECK (diet IN ('vegetarian', 'non_vegetarian', 'eggetarian', 'vegan')),
  physical_status TEXT NOT NULL CHECK (physical_status IN ('normal', 'physically_challenged')),
  education TEXT NOT NULL,
  college TEXT,
  occupation TEXT NOT NULL,
  employed_in TEXT NOT NULL CHECK (employed_in IN ('private', 'government', 'business', 'defence', 'self_employed', 'not_working')),
  annual_income TEXT,
  work_location TEXT,
  family_type TEXT NOT NULL CHECK (family_type IN ('joint', 'nuclear')),
  family_values TEXT NOT NULL CHECK (family_values IN ('orthodox', 'traditional', 'moderate', 'liberal')),
  fathers_occupation TEXT,
  mothers_occupation TEXT,
  siblings_count INTEGER DEFAULT 0,
  horoscope_rashi TEXT,
  horoscope_nakshatra TEXT,
  horoscope_gothram TEXT,
  horoscope_kundali_url TEXT,
  partner_preferences JSONB NOT NULL DEFAULT '{}',
  verification_status TEXT NOT NULL DEFAULT 'pending' CHECK (verification_status IN ('pending', 'verified', 'rejected')),
  verification_documents TEXT[] DEFAULT '{}',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Profile photos
CREATE TABLE public.profile_photos (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  profile_id UUID REFERENCES public.matrimony_profiles(id) ON DELETE CASCADE NOT NULL,
  url TEXT NOT NULL,
  is_primary BOOLEAN DEFAULT FALSE,
  is_blurred BOOLEAN DEFAULT TRUE, -- Privacy: photos blurred by default
  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Connection requests (Express Interest)
CREATE TABLE public.connection_requests (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  sender_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  receiver_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  sender_profile_id UUID REFERENCES public.matrimony_profiles(id) ON DELETE CASCADE NOT NULL,
  receiver_profile_id UUID REFERENCES public.matrimony_profiles(id) ON DELETE CASCADE NOT NULL,
  message TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined', 'blocked')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  responded_at TIMESTAMP WITH TIME ZONE
);

-- Shortlists / Favorites
CREATE TABLE public.shortlists (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  profile_id UUID REFERENCES public.matrimony_profiles(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, profile_id)
);

-- Connection messages (for chat between accepted connections)
CREATE TABLE public.connection_messages (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  connection_id UUID REFERENCES public.connection_requests(id) ON DELETE CASCADE NOT NULL,
  sender_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- BLOG TABLES
-- ============================================

CREATE TABLE public.blog_posts (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  cover_image TEXT,
  author_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  author_name TEXT NOT NULL,
  author_avatar TEXT,
  published_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  tags TEXT[] DEFAULT '{}',
  category TEXT NOT NULL CHECK (category IN ('relationship-advice', 'cultural-traditions', 'wedding-planning', 'success-stories', 'community-news', 'legal-financial')),
  read_time INTEGER DEFAULT 5,
  is_published BOOLEAN DEFAULT TRUE
);

-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.matrimony_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profile_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.connection_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shortlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

-- Profiles: users can read all, but only update their own
CREATE POLICY "Profiles are viewable by authenticated users" ON public.profiles
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Matrimony Profiles: Only authenticated users can view (community privacy)
CREATE POLICY "Matrimony profiles viewable by authenticated users" ON public.matrimony_profiles
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Users can create own matrimony profile" ON public.matrimony_profiles
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own matrimony profile" ON public.matrimony_profiles
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Admins can update any profile" ON public.matrimony_profiles
  FOR UPDATE USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'));

-- Profile Photos: Only visible to profile owner or connected users
CREATE POLICY "Profile photos viewable by owner" ON public.profile_photos
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.matrimony_profiles mp
      WHERE mp.id = profile_photos.profile_id AND mp.user_id = auth.uid()
    )
  );

CREATE POLICY "Profile photos viewable by connected users" ON public.profile_photos
  FOR SELECT USING (
    NOT is_blurred OR
    EXISTS (
      SELECT 1 FROM public.connection_requests cr
      WHERE (
        (cr.sender_id = auth.uid() AND cr.receiver_profile_id = profile_photos.profile_id)
        OR (cr.receiver_id = auth.uid() AND cr.sender_profile_id = profile_photos.profile_id)
      ) AND cr.status = 'accepted'
    )
  );

CREATE POLICY "Users can manage own profile photos" ON public.profile_photos
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.matrimony_profiles mp
      WHERE mp.id = profile_photos.profile_id AND mp.user_id = auth.uid()
    )
  );

-- Connection Requests
CREATE POLICY "Users can view connection requests they sent or received" ON public.connection_requests
  FOR SELECT USING (auth.uid() = sender_id OR auth.uid() = receiver_id);

CREATE POLICY "Users can create connection requests" ON public.connection_requests
  FOR INSERT WITH CHECK (auth.uid() = sender_id);

CREATE POLICY "Users can update connection requests they received" ON public.connection_requests
  FOR UPDATE USING (auth.uid() = receiver_id);

-- Shortlists
CREATE POLICY "Users can manage own shortlists" ON public.shortlists
  FOR ALL USING (auth.uid() = user_id);

-- Connection Messages
CREATE POLICY "Users can view messages in their connections" ON public.connection_messages
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.connection_requests cr
      WHERE cr.id = connection_messages.connection_id
      AND (cr.sender_id = auth.uid() OR cr.receiver_id = auth.uid())
      AND cr.status = 'accepted'
    )
  );

CREATE POLICY "Users can send messages in their connections" ON public.connection_messages
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.connection_requests cr
      WHERE cr.id = connection_messages.connection_id
      AND (cr.sender_id = auth.uid() OR cr.receiver_id = auth.uid())
      AND cr.status = 'accepted'
    )
    AND auth.uid() = sender_id
  );

-- Blog Posts: Public read for published posts
CREATE POLICY "Published blog posts are publicly viewable" ON public.blog_posts
  FOR SELECT USING (is_published = TRUE);

CREATE POLICY "Authenticated users can view all blog posts" ON public.blog_posts
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Admins can manage blog posts" ON public.blog_posts
  FOR ALL USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'));

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================

CREATE INDEX idx_matrimony_profiles_user_id ON public.matrimony_profiles(user_id);
CREATE INDEX idx_matrimony_profiles_religion_community ON public.matrimony_profiles(religion, community);
CREATE INDEX idx_matrimony_profiles_age ON public.matrimony_profiles(date_of_birth);
CREATE INDEX idx_matrimony_profiles_location ON public.matrimony_profiles(work_location);
CREATE INDEX idx_matrimony_profiles_active ON public.matrimony_profiles(is_active) WHERE is_active = TRUE;

CREATE INDEX idx_connection_requests_sender ON public.connection_requests(sender_id);
CREATE INDEX idx_connection_requests_receiver ON public.connection_requests(receiver_id);
CREATE INDEX idx_connection_requests_status ON public.connection_requests(status);

CREATE INDEX idx_shortlists_user ON public.shortlists(user_id);

CREATE INDEX idx_connection_messages_connection ON public.connection_messages(connection_id);
CREATE INDEX idx_connection_messages_sender ON public.connection_messages(sender_id);
CREATE INDEX idx_connection_messages_created ON public.connection_messages(created_at);

CREATE INDEX idx_blog_posts_slug ON public.blog_posts(slug);
CREATE INDEX idx_blog_posts_category ON public.blog_posts(category);
CREATE INDEX idx_blog_posts_published ON public.blog_posts(published_at) WHERE is_published = TRUE;

-- ============================================
-- UPDATED_AT TRIGGERS
-- ============================================

CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER set_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_matrimony_profiles_updated_at
  BEFORE UPDATE ON public.matrimony_profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_blog_posts_updated_at
  BEFORE UPDATE ON public.blog_posts
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();