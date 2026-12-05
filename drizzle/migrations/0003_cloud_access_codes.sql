CREATE TABLE public.access_codes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE,
  max_uses int NOT NULL DEFAULT 1,
  uses int NOT NULL DEFAULT 0,
  note text NOT NULL DEFAULT '',
  created_by uuid DEFAULT auth.uid(),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.access_codes TO authenticated;
GRANT ALL ON public.access_codes TO service_role;
ALTER TABLE public.access_codes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins manage codes" ON public.access_codes FOR ALL TO authenticated
  USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

CREATE TABLE public.cloud_access (
  user_id uuid PRIMARY KEY,
  code_id uuid,
  granted_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.cloud_access TO authenticated;
GRANT ALL ON public.cloud_access TO service_role;
ALTER TABLE public.cloud_access ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users see own access or admins all" ON public.cloud_access FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.has_role(auth.uid(),'admin'));

CREATE OR REPLACE FUNCTION public.redeem_access_code(_code text)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE c public.access_codes;
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Sign in first'; END IF;
  IF EXISTS (SELECT 1 FROM public.cloud_access WHERE user_id = auth.uid()) THEN RETURN true; END IF;
  SELECT * INTO c FROM public.access_codes WHERE upper(code) = upper(trim(_code)) FOR UPDATE;
  IF c.id IS NULL OR c.uses >= c.max_uses THEN RETURN false; END IF;
  UPDATE public.access_codes SET uses = uses + 1 WHERE id = c.id;
  INSERT INTO public.cloud_access(user_id, code_id) VALUES (auth.uid(), c.id);
  RETURN true;
END $$;
REVOKE ALL ON FUNCTION public.redeem_access_code(text) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.redeem_access_code(text) TO authenticated;

CREATE OR REPLACE FUNCTION public.grant_owner_admin()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF new.email_confirmed_at IS NOT NULL AND lower(new.email) = 'enzofroste@gmail.com' THEN
    INSERT INTO public.user_roles(user_id, role) VALUES (new.id, 'admin') ON CONFLICT DO NOTHING;
  END IF;
  RETURN new;
END $$;
CREATE TRIGGER on_auth_user_created_owner_admin AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.grant_owner_admin();
CREATE TRIGGER on_auth_user_confirmed_owner_admin AFTER UPDATE OF email_confirmed_at ON auth.users
  FOR EACH ROW WHEN (old.email_confirmed_at IS NULL AND new.email_confirmed_at IS NOT NULL)
  EXECUTE FUNCTION public.grant_owner_admin();