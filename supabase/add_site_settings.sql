-- ============================================================================
-- PONGRAD DIGITAL HUB — ตารางตั้งค่าเว็บไซต์ (Site Settings)
-- ใช้สำหรับเก็บภาพพื้นหลังส่วนหัวเว็บ (Hero Background) และการตั้งค่าอื่นๆ ของแอดมิน
-- นำสคริปต์นี้ไปรันใน Supabase SQL Editor ได้ทันที (ไม่กระทบตารางเดิม)
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.site_settings (
    key TEXT PRIMARY KEY,
    value JSONB NOT NULL DEFAULT '{}'::jsonb,
    updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can view site settings" ON public.site_settings;
DROP POLICY IF EXISTS "Authenticated admins can manage site settings" ON public.site_settings;

-- อนุญาตให้บุคคลทั่วไปอ่านค่าการตั้งค่าเว็บไซต์ได้
CREATE POLICY "Public can view site settings"
ON public.site_settings FOR SELECT
USING (true);

-- อนุญาตให้ผู้ดูแลระบบที่ล็อกอินแล้วแก้ไขค่าการตั้งค่าเว็บไซต์ได้
CREATE POLICY "Authenticated admins can manage site settings"
ON public.site_settings FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

GRANT SELECT ON public.site_settings TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.site_settings TO authenticated;

-- ค่าเริ่มต้นของภาพพื้นหลังส่วน Hero
INSERT INTO public.site_settings (key, value)
VALUES (
    'hero_background',
    '{"image_url": "/images/slides/slide-campus.jpg", "opacity": 0.22, "position": "center"}'::jsonb
)
ON CONFLICT (key) DO NOTHING;

NOTIFY pgrst, 'reload schema';
