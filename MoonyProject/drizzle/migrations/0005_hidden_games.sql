CREATE TABLE public.hidden_games (game_id text PRIMARY KEY, hidden_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT ON public.hidden_games TO anon, authenticated;
GRANT INSERT, DELETE ON public.hidden_games TO authenticated;
GRANT ALL ON public.hidden_games TO service_role;
ALTER TABLE public.hidden_games ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone reads hidden games" ON public.hidden_games FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins hide games" ON public.hidden_games FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins unhide games" ON public.hidden_games FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete any game" ON public.published_games FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));