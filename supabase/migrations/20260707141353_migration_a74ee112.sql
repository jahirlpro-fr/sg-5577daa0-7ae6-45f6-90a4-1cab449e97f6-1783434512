-- Création des tables pour Sari en Seine

-- Table tenues
CREATE TABLE IF NOT EXISTS tenues (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nom TEXT NOT NULL,
  categorie TEXT NOT NULL CHECK (categorie IN ('femme', 'homme', 'enfant', 'bijoux')),
  sous_categorie TEXT,
  couleur_dominante TEXT,
  description_courte TEXT,
  histoire TEXT,
  prix_min INTEGER,
  prix_max INTEGER,
  statut_disponibilite TEXT DEFAULT 'disponible',
  slug TEXT UNIQUE NOT NULL,
  date_creation TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table photos_tenues
CREATE TABLE IF NOT EXISTS photos_tenues (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tenue_id UUID REFERENCES tenues(id) ON DELETE CASCADE,
  url_storage TEXT NOT NULL,
  ordre_affichage INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table combos
CREATE TABLE IF NOT EXISTS combos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nom TEXT NOT NULL,
  tenue_femme_id UUID REFERENCES tenues(id) ON DELETE SET NULL,
  tenue_homme_id UUID REFERENCES tenues(id) ON DELETE SET NULL,
  description TEXT,
  prix_min INTEGER,
  slug TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table services
CREATE TABLE IF NOT EXISTS services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nom TEXT NOT NULL,
  description_courte TEXT,
  description_longue TEXT,
  image_url TEXT,
  slug TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table temoignages
CREATE TABLE IF NOT EXISTS temoignages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nom_client TEXT NOT NULL,
  texte TEXT NOT NULL,
  note INTEGER CHECK (note >= 1 AND note <= 5),
  visible BOOLEAN DEFAULT true,
  date_creation TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table demandes_contact
CREATE TABLE IF NOT EXISTS demandes_contact (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nom TEXT NOT NULL,
  email TEXT NOT NULL,
  telephone TEXT,
  ville TEXT,
  date_evenement_souhaitee DATE,
  sujet TEXT NOT NULL,
  tenue_ou_service_reference TEXT,
  message TEXT NOT NULL,
  statut_lu BOOLEAN DEFAULT false,
  date_creation TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index pour améliorer les performances
CREATE INDEX IF NOT EXISTS idx_tenues_categorie ON tenues(categorie);
CREATE INDEX IF NOT EXISTS idx_tenues_slug ON tenues(slug);
CREATE INDEX IF NOT EXISTS idx_photos_tenues_tenue_id ON photos_tenues(tenue_id);
CREATE INDEX IF NOT EXISTS idx_demandes_contact_statut_lu ON demandes_contact(statut_lu);
CREATE INDEX IF NOT EXISTS idx_temoignages_visible ON temoignages(visible);

-- RLS: lecture publique, écriture admin uniquement
ALTER TABLE tenues ENABLE ROW LEVEL SECURITY;
ALTER TABLE photos_tenues ENABLE ROW LEVEL SECURITY;
ALTER TABLE combos ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE temoignages ENABLE ROW LEVEL SECURITY;
ALTER TABLE demandes_contact ENABLE ROW LEVEL SECURITY;

-- Policies pour tenues
CREATE POLICY "public_read_tenues" ON tenues FOR SELECT USING (true);
CREATE POLICY "auth_insert_tenues" ON tenues FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_tenues" ON tenues FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_tenues" ON tenues FOR DELETE USING (auth.uid() IS NOT NULL);

-- Policies pour photos_tenues
CREATE POLICY "public_read_photos" ON photos_tenues FOR SELECT USING (true);
CREATE POLICY "auth_insert_photos" ON photos_tenues FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_photos" ON photos_tenues FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_photos" ON photos_tenues FOR DELETE USING (auth.uid() IS NOT NULL);

-- Policies pour combos
CREATE POLICY "public_read_combos" ON combos FOR SELECT USING (true);
CREATE POLICY "auth_insert_combos" ON combos FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_combos" ON combos FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_combos" ON combos FOR DELETE USING (auth.uid() IS NOT NULL);

-- Policies pour services
CREATE POLICY "public_read_services" ON services FOR SELECT USING (true);
CREATE POLICY "auth_insert_services" ON services FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_services" ON services FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_services" ON services FOR DELETE USING (auth.uid() IS NOT NULL);

-- Policies pour temoignages (lecture publique uniquement des témoignages visibles)
CREATE POLICY "public_read_temoignages" ON temoignages FOR SELECT USING (visible = true);
CREATE POLICY "auth_read_all_temoignages" ON temoignages FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "auth_insert_temoignages" ON temoignages FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_temoignages" ON temoignages FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_temoignages" ON temoignages FOR DELETE USING (auth.uid() IS NOT NULL);

-- Policies pour demandes_contact (insertion publique, lecture admin uniquement)
CREATE POLICY "anon_insert_demandes" ON demandes_contact FOR INSERT WITH CHECK (true);
CREATE POLICY "auth_read_demandes" ON demandes_contact FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_demandes" ON demandes_contact FOR UPDATE USING (auth.uid() IS NOT NULL);