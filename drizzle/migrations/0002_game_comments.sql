CREATE TABLE public.game_comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  game_id text NOT NULL,
  user_id uuid NOT NULL DEFAULT auth.uid(),
  author_name text NOT NULL DEFAULT 'Player',
  body text NOT NULL CHECK (char_length(body) BETWEEN 1 AND 500),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX game_comments_game_idx ON public.game_comments (game_id, created_at DESC);
GRANT SELECT ON public.game_comments TO anon;
GRANT SELECT, INSERT, DELETE ON public.game_comments TO authenticated;
GRANT ALL ON public.game_comments TO service_role;
ALTER TABLE public.game_comments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone reads comments" ON public.game_comments FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Users post own comments" ON public.game_comments FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users or admins delete comments" ON public.game_comments FOR DELETE TO authenticated USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));