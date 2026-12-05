CREATE TABLE public.published_games (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  developer_id uuid NOT NULL DEFAULT auth.uid(),
  title text NOT NULL,
  genre text NOT NULL DEFAULT 'Arcade',
  description text NOT NULL DEFAULT '',
  embed_url text NOT NULL,
  cover_url text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.published_games TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.published_games TO authenticated;
GRANT ALL ON public.published_games TO service_role;
ALTER TABLE public.published_games ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view games" ON public.published_games FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Developers add own games" ON public.published_games FOR INSERT TO authenticated WITH CHECK (developer_id = auth.uid() AND embed_url LIKE 'https://%');
CREATE POLICY "Developers update own games" ON public.published_games FOR UPDATE TO authenticated USING (developer_id = auth.uid()) WITH CHECK (developer_id = auth.uid() AND embed_url LIKE 'https://%');
CREATE POLICY "Developers delete own games" ON public.published_games FOR DELETE TO authenticated USING (developer_id = auth.uid());
CREATE POLICY "Covers are public" ON storage.objects FOR SELECT USING (bucket_id = 'game-covers');
CREATE POLICY "Developers upload covers" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'game-covers' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "Developers delete covers" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'game-covers' AND (storage.foldername(name))[1] = auth.uid()::text);