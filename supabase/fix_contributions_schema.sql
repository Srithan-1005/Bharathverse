-- ============================================================
-- Fix: Add missing columns to the contributions table
-- ============================================================

-- Check if media_urls column exists, if not, add it
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM information_schema.columns
        WHERE table_name = 'contributions'
        AND column_name = 'media_urls'
    ) THEN
        ALTER TABLE public.contributions ADD COLUMN media_urls TEXT[] DEFAULT '{}';
    END IF;
END $$;

-- Verify other common columns needed for moderation
DO $$
BEGIN
    IF NOT EXISTS ( SELECT 1 FROM information_schema.columns WHERE table_name = 'contributions' AND column_name = 'admin_notes' ) THEN
        ALTER TABLE public.contributions ADD COLUMN admin_notes TEXT;
    END IF;
    
    IF NOT EXISTS ( SELECT 1 FROM information_schema.columns WHERE table_name = 'contributions' AND column_name = 'reviewed_by' ) THEN
        ALTER TABLE public.contributions ADD COLUMN reviewed_by UUID REFERENCES auth.users ON DELETE SET NULL;
    END IF;
    
    IF NOT EXISTS ( SELECT 1 FROM information_schema.columns WHERE table_name = 'contributions' AND column_name = 'reviewed_at' ) THEN
        ALTER TABLE public.contributions ADD COLUMN reviewed_at TIMESTAMP WITH TIME ZONE;
    END IF;
END $$;

-- Refresh PostgREST cache (optional but helpful)
NOTIFY pgrst, 'reload schema';
