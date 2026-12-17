-- ============================================================================
-- PONGRAD DIGITAL HUB — ทำเนียบครูและบุคลากรปัจจุบัน + สถิติจำนวนนักเรียน
-- ดึงข้อมูลตั้งต้นจากโปรเจกต์ PONGRAD-PLAN / pongrad-leave / PONGRAD-PP5 / PONGRAD69
-- นำสคริปต์นี้ไปรันใน Supabase SQL Editor ได้ทันที (ไม่กระทบตารางเดิม)
-- ============================================================================

-- 1. ตารางทำเนียบครูและบุคลากรปัจจุบัน (hub_staff)
CREATE TABLE IF NOT EXISTS public.hub_staff (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    full_name TEXT NOT NULL,
    short_name TEXT NOT NULL DEFAULT '',
    "position" TEXT NOT NULL DEFAULT 'ครู',
    department TEXT NOT NULL DEFAULT '',
    subjects TEXT NOT NULL DEFAULT '',
    staff_group TEXT NOT NULL DEFAULT 'ประถมศึกษา'
      CHECK (staff_group IN ('ผู้บริหาร', 'ปฐมวัย', 'ประถมศึกษา', 'บุคลากรสนับสนุน')),
    photo_url TEXT NOT NULL DEFAULT '',
    sort_order INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_hub_staff_sort_order
    ON public.hub_staff (sort_order ASC, created_at ASC);

ALTER TABLE public.hub_staff ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can view active hub staff" ON public.hub_staff;
DROP POLICY IF EXISTS "Authenticated admins can manage hub staff" ON public.hub_staff;

CREATE POLICY "Public can view active hub staff"
ON public.hub_staff FOR SELECT
USING (is_active = true);

CREATE POLICY "Authenticated admins can manage hub staff"
ON public.hub_staff FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

GRANT SELECT ON public.hub_staff TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.hub_staff TO authenticated;

-- ข้อมูลตั้งต้นผู้บริหารและคณะครู 10 ท่าน
INSERT INTO public.hub_staff (full_name, short_name, "position", department, subjects, staff_group, sort_order)
SELECT v.full_name, v.short_name, v."position", v.department, v.subjects, v.staff_group, v.sort_order
FROM (VALUES
    ('นางสาวอำพร คงเจริญ', 'ผอ.อำพร', 'ผู้อำนวยการสถานศึกษา', 'บริหารสถานศึกษา', 'บริหารจัดการสถานศึกษา', 'ผู้บริหาร', 1),
    ('นางสาวธารารัตน์ สามิภักดิ์', 'ครูธารารัตน์', 'ครู ชำนาญการ (ค.ศ.2)', 'ระดับปฐมวัย (อ.1 – อ.2) / งานกลุ่มบริหารบุคคล', 'การจัดประสบการณ์การเรียนรู้ระดับปฐมวัย', 'ปฐมวัย', 2),
    ('นางสาวนภาวรรณ สันดิษฐ์', 'ครูนภาวรรณ', 'ครู', 'ระดับปฐมวัย (อ.3)', 'การจัดประสบการณ์การเรียนรู้ระดับปฐมวัย', 'ปฐมวัย', 3),
    ('นางสาวณิชนันทน์ การบุญ', 'ครูณิชนันทน์', 'ครู', 'ครูประจำชั้น ป.1', 'ภาษาไทย / สอนประจำชั้น ป.1', 'ประถมศึกษา', 4),
    ('นางสาวกชกร อรัญวัชน์', 'ครูกชกร', 'ครู', 'ครูประจำชั้น ป.2', 'ภาษาไทย / ภาษาไทยสร้างสรรค์', 'ประถมศึกษา', 5),
    ('นางสาวรักชนก โสภักต์', 'ครูรักชนก', 'ครู', 'ครูประจำชั้น ป.3', 'คอมพิวเตอร์ (วิทยาการคำนวณ) / ศิลปะ', 'ประถมศึกษา', 6),
    ('นางสาวมณีมัญชุ์ ศาสตร์ทรัพย์', 'ครูมณีมัญชุ์', 'ครู', 'ครูประจำชั้น ป.4', 'วิทยาศาสตร์และเทคโนโลยี', 'ประถมศึกษา', 7),
    ('นายณัฐวุฒิ คำจันทร์', 'ครูณัฐวุฒิ', 'ครู', 'ครูประจำชั้น ป.5', 'สุขศึกษาและพลศึกษา / ลูกเสือ–เนตรนารี', 'ประถมศึกษา', 8),
    ('นางสาวชมพูนุท บุญอากาศ', 'ครูชมพูนุท', 'ครู', 'ครูประจำชั้น ป.6 / หัวหน้างานวิชาการและวัดผล', 'ภาษาอังกฤษพื้นฐานและเพิ่มเติม / การงานอาชีพ', 'ประถมศึกษา', 9),
    ('นางสาวจันทนิภา เขียวละลิ้ม', 'ครูจันทนิภา', 'ครู', 'ครูประจำชั้น ป.6', 'คณิตศาสตร์ / สังคมศึกษาฯ / ประวัติศาสตร์', 'ประถมศึกษา', 10),
    ('นางสาวดวงพร หวังอ้อมกลาง', 'ครูดวงพร', 'ครูชำนาญการ (ศูนย์การศึกษาพิเศษฯ)', 'ครูศูนย์ฯ ห้องเรียนเรียนรวม (Resource Room)', 'การศึกษาพิเศษและห้องเรียนเสริมวิชาการสู่การเรียนรวม', 'ประถมศึกษา', 11),
    ('เจ้าหน้าที่ธุรการโรงเรียน (กดแก้ไขเพื่อระบุชื่อ)', 'ธุรการ', 'เจ้าหน้าที่ธุรการโรงเรียน', 'งานธุรการและสารบรรณโรงเรียน', 'บริหารงานเอกสาร สารบรรณ และการประสานงานทั่วไป', 'บุคลากรสนับสนุน', 12),
    ('นายเอกชัย ปลื้มใจ', 'ครูเอก', 'ครูพี่เลี้ยงเด็กพิการ', 'ห้องเรียนเสริมวิชาการสู่การเรียนรวม / ผู้ดูแลระบบดิจิทัล', 'ดูแลช่วยเหลือนักเรียนพิเศษและพัฒนาระบบสารสนเทศโรงเรียน', 'บุคลากรสนับสนุน', 13),
    ('นักการภารโรง (กดแก้ไขเพื่อระบุชื่อ)', 'ภารโรง', 'นักการภารโรง', 'งานอาคารสถานที่และภูมิทัศน์โรงเรียน', 'ดูแลความสะอาด ความปลอดภัย และบำรุงรักษาอาคารสถานที่', 'บุคลากรสนับสนุน', 14)
) AS v(full_name, short_name, "position", department, subjects, staff_group, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM public.hub_staff LIMIT 1);

-- 2. ตรวจสอบตาราง site_settings และเพิ่มค่าเริ่มต้นจำนวนนักเรียนปัจจุบัน
CREATE TABLE IF NOT EXISTS public.site_settings (
    key TEXT PRIMARY KEY,
    value JSONB NOT NULL DEFAULT '{}'::jsonb,
    updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can view site settings" ON public.site_settings;
DROP POLICY IF EXISTS "Authenticated admins can manage site settings" ON public.site_settings;

CREATE POLICY "Public can view site settings"
ON public.site_settings FOR SELECT
USING (true);

CREATE POLICY "Authenticated admins can manage site settings"
ON public.site_settings FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

GRANT SELECT ON public.site_settings TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.site_settings TO authenticated;

INSERT INTO public.site_settings (key, value)
VALUES (
    'student_stats',
    '{"total_students": 120, "kindergarten_count": 32, "primary_count": 88, "academic_year": "2569"}'::jsonb
)
ON CONFLICT (key) DO NOTHING;

NOTIFY pgrst, 'reload schema';
