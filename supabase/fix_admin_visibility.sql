-- ============================================================
-- Fix: Admin Visibility and RLS Policies
-- ============================================================

-- 1. Ensure the is_admin function is correctly defined and bypasses RLS on the profiles table
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean AS $$
BEGIN
  -- We use a subquery with security definer to avoid recursive RLS issues
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

-- 2. Ensure your user account is an admin
-- REPLACE 'your-email@example.com' with your actual email if needed
UPDATE public.profiles
SET role = 'admin'
WHERE email = 'konthamsrithan@gmail.com' OR username = 'newadmin99';

-- 3. Fix Contributions RLS (More explicit admin check)
DROP POLICY IF EXISTS "contributions_user_select" ON public.contributions;
CREATE POLICY "contributions_user_select" ON public.contributions
FOR SELECT USING (
  auth.uid() = user_id 
  OR (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'
);

-- 4. Fix Hidden Gems RLS (More explicit admin check)
DROP POLICY IF EXISTS "gems_public_read" ON public.hidden_gems;
CREATE POLICY "gems_public_read" ON public.hidden_gems
FOR SELECT USING (
  status = 'approved' 
  OR auth.uid() = user_id 
  OR (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'
);

-- 5. Notify the schema cache to refresh
NOTIFY pgrst, 'reload schema';
