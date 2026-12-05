CREATE TYPE public.app_role AS ENUM ('admin', 'user');
CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own roles" ON public.user_roles FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role) $$;

ALTER TABLE public.published_games
  ADD COLUMN status text NOT NULL DEFAULT 'pending',
  ADD COLUMN studio_name text NOT NULL DEFAULT '',
  ADD COLUMN contact_email text NOT NULL DEFAULT '',
  ADD COLUMN controls text NOT NULL DEFAULT '',
  ADD COLUMN orientation text NOT NULL DEFAULT 'landscape',
  ADD COLUMN mobile_friendly boolean NOT NULL DEFAULT false,
  ADD COLUMN multiplayer boolean NOT NULL DEFAULT false,
  ADD COLUMN review_note text NOT NULL DEFAULT '';
ALTER TABLE public.published_games ADD CONSTRAINT published_games_status_check CHECK (status IN ('pending','approved','rejected'));

CREATE OR REPLACE FUNCTION public.force_pending_status() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin') THEN
    IF TG_OP = 'INSERT' THEN NEW.status := 'pending'; NEW.review_note := '';
    ELSE NEW.status := 'pending'; NEW.review_note := OLD.review_note; END IF;
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER published_games_force_pending BEFORE INSERT OR UPDATE ON public.published_games FOR EACH ROW EXECUTE FUNCTION public.force_pending_status();

DROP POLICY "Anyone can view games" ON public.published_games;
CREATE POLICY "Public sees approved games" ON public.published_games FOR SELECT TO anon, authenticated USING (status = 'approved' OR developer_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins review games" ON public.published_games FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
DROP POLICY "Covers are public" ON storage.objects;
DROP POLICY "Developers upload covers" ON storage.objects;
DROP POLICY "Developers delete covers" ON storage.objects;