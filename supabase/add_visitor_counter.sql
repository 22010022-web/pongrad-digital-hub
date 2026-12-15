-- ============================================================================
-- PONGRAD DIGITAL HUB — ตัวนับจำนวนผู้เยี่ยมชมเว็บไซต์ (Visitor Counter)
-- นำสคริปต์นี้ไปรันใน Supabase SQL Editor ได้ทันที (ไม่กระทบตารางเดิม)
-- ============================================================================

-- 1. สร้างตารางเก็บสถิติผู้เข้าชม
CREATE TABLE IF NOT EXISTS public.site_stats (
    key TEXT PRIMARY KEY,
    total_visits BIGINT NOT NULL DEFAULT 0,
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- เพิ่มแถวเริ่มต้นสำหรับ PONGRAD DIGITAL HUB
INSERT INTO public.site_stats (key, total_visits)
VALUES ('pongrad_hub', 0)
ON CONFLICT (key) DO NOTHING;

-- 2. เปิดใช้งาน Row Level Security (RLS)
ALTER TABLE public.site_stats ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can view site stats" ON public.site_stats;
CREATE POLICY "Public can view site stats"
ON public.site_stats FOR SELECT
USING (true);

-- 3. สร้างฟังก์ชันเพิ่มยอดผู้เข้าชมแบบ Atomic (ปลอดภัย ไม่ต้องเปิดสิทธิ์ UPDATE ตรงๆ)
CREATE OR REPLACE FUNCTION public.increment_site_visits(stat_key TEXT DEFAULT 'pongrad_hub')
RETURNS BIGINT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    new_count BIGINT;
BEGIN
    INSERT INTO public.site_stats (key, total_visits, updated_at)
    VALUES (stat_key, 1, now())
    ON CONFLICT (key)
    DO UPDATE SET
        total_visits = public.site_stats.total_visits + 1,
        updated_at = now()
    RETURNING total_visits INTO new_count;

    RETURN new_count;
END;
$$;

-- อนุญาตให้ทั้งผู้เยี่ยมชมทั่วไป (anon) และผู้ใช้ที่ล็อกอิน (authenticated) เรียกฟังก์ชันนี้ได้
GRANT EXECUTE ON FUNCTION public.increment_site_visits(TEXT) TO anon, authenticated;

-- รีโหลด schema cache ของ PostgREST ทันที
NOTIFY pgrst, 'reload schema';
