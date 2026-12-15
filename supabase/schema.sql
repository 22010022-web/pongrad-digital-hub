-- ============================================================================
-- PONGRAD DIGITAL HUB — Supabase SQL Migration & Seed Data
-- โรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร) สพป.จันทบุรี เขต 1
-- นำสคริปต์นี้ไปรันใน Supabase SQL Editor ได้ทันที
-- ============================================================================

-- 1. สร้างตารางเก็บรายการระบบดิจิทัลของโรงเรียน
CREATE TABLE IF NOT EXISTS public.hub_projects (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    code TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'ready', 'developing')),
    url TEXT NOT NULL DEFAULT '#',
    icon TEXT NOT NULL DEFAULT 'globe',
    color TEXT NOT NULL DEFAULT 'purple',
    sort_order INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- สร้าง index สำหรับการเรียงลำดับและการค้นหา
CREATE INDEX IF NOT EXISTS idx_hub_projects_sort_order
    ON public.hub_projects (sort_order ASC, created_at ASC);

-- ฟังก์ชันและ Trigger อัปเดต updated_at อัตโนมัติเมื่อแก้ไขข้อมูล
CREATE OR REPLACE FUNCTION public.set_hub_projects_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_hub_projects_updated_at ON public.hub_projects;
CREATE TRIGGER trg_hub_projects_updated_at
    BEFORE UPDATE ON public.hub_projects
    FOR EACH ROW
    EXECUTE FUNCTION public.set_hub_projects_updated_at();

-- 2. เปิดใช้งาน Row Level Security (RLS)
ALTER TABLE public.hub_projects ENABLE ROW LEVEL SECURITY;

-- ลบ Policy เดิมหากมีอยู่แล้วเพื่อให้รันซ้ำได้ปลอดภัย
DROP POLICY IF EXISTS "Public can view active hub projects" ON public.hub_projects;
DROP POLICY IF EXISTS "Authenticated admins can manage hub projects" ON public.hub_projects;

-- อนุญาตให้บุคคลทั่วไปอ่านรายการระบบที่เปิดใช้งานได้
CREATE POLICY "Public can view active hub projects"
ON public.hub_projects FOR SELECT
USING (is_active = true);

-- อนุญาตให้ผู้ดูแลระบบที่ล็อกอินแล้วจัดการข้อมูลได้ทั้งหมด
CREATE POLICY "Authenticated admins can manage hub projects"
ON public.hub_projects FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- 3. เพิ่มข้อมูลตั้งต้น (Seed Data) ทั้ง 9 ระบบ (ป้องกันการเพิ่มซ้ำหากมีข้อมูลอยู่แล้ว)
INSERT INTO public.hub_projects (code, title, description, category, status, url, icon, color, sort_order)
SELECT v.code, v.title, v.description, v.category, v.status, v.url, v.icon, v.color, v.sort_order
FROM (VALUES
    ('PONGRAD-PLAN', 'ระบบส่งและนิเทศแผนการสอนออนไลน์', 'ระบบส่งแผนการสอน ตรวจนิเทศ และลงนามลายเซ็นอิเล็กทรอนิกส์สำหรับผู้อำนวยการ เชื่อมต่อ Google Drive & LINE', 'บริหารวิชาการ', 'active', 'https://pongrad-plan.vercel.app/', 'file-check-2', 'purple', 1),
    ('PONGRAD-PP5', 'ระบบ ปพ.5 ออนไลน์', 'เว็บแอปบันทึกคะแนน เวลาเรียน การประเมินคุณลักษณะ และออกรายงาน ปพ.5 มาตรฐานขนาด A4', 'บริหารวิชาการ', 'developing', '#', 'clipboard-list', 'pink', 2),
    ('PONGRAD-LEAVE', 'ระบบใบลาครูออนไลน์', 'ยื่นใบลา ตรวจสอบโดยงานบุคคล คำนวณสถิติวันลา ลงนามอนุมัติ ผอ. แจ้งเตือนผ่าน LINE และพิมพ์ฟอร์ม A4', 'บริหารงานบุคคล/ทั่วไป', 'ready', '#', 'calendar-check', 'blue', 3),
    ('Pongrad SpEd', 'พอร์ทัลงานการศึกษาพิเศษ', 'เว็บพอร์ทัลและพอร์ตโฟลิโอติดตามพัฒนาการนักเรียนการศึกษาพิเศษ ดีไซน์ Liquid Glass ทันสมัย', 'การศึกษาพิเศษ', 'active', '#', 'heart-handshake', 'pink', 4),
    ('PONGRAD-NEWS', 'ระบบสร้างจดหมายข่าวโรงเรียน', 'เครื่องมือจัดทำวารสารและสื่อประชาสัมพันธ์กิจกรรมโรงเรียนสำหรับเผยแพร่บนเพจทางการ', 'ประชาสัมพันธ์', 'active', '#', 'newspaper', 'rose', 5),
    ('PONGRAD-WEB', 'เว็บไซต์หลักโรงเรียน (ส่วนราชการ)', 'หน้าเว็บไซต์ข้อมูลพื้นฐาน ประวัติโรงเรียน บุคลากร และข่าวสารประกาศของสถานศึกษา', 'ประชาสัมพันธ์', 'active', '#', 'globe', 'purple', 6),
    ('PONGRAD-GALLERY', 'ระบบคลังภาพกิจกรรมโรงเรียน', 'ระบบรวบรวมและจัดหมวดหมู่ภาพถ่ายกิจกรรมของโรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)', 'ประชาสัมพันธ์', 'active', '#', 'images', 'emerald', 7),
    ('English Letter Spinner', 'เกมวงล้อสื่อการสอนภาษาอังกฤษ A–J', 'สื่อการสอนแบบโต้ตอบพร้อมเสียงอ่านออกเสียง เอฟเฟกต์ และโหมดกล้อง AR สำหรับนักเรียน', 'สื่อการสอน/เครื่องมือ', 'active', '#', 'gamepad-2', 'indigo', 8),
    ('PDF Tools By ครูเอก', 'ชุดเครื่องมือจัดการไฟล์ PDF ออฟไลน์', 'รวมเครื่องมือรวมไฟล์ แยกหน้า และจัดการเอกสาร PDF บนเบราว์เซอร์โดยไม่ต้องอัปโหลดข้อมูล', 'สื่อการสอน/เครื่องมือ', 'active', '#', 'file-text', 'blue', 9)
) AS v(code, title, description, category, status, url, icon, color, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM public.hub_projects LIMIT 1);

-- 4. ตารางและฟังก์ชันนับจำนวนผู้เยี่ยมชมเว็บไซต์ (Visitor Counter)
CREATE TABLE IF NOT EXISTS public.site_stats (
    key TEXT PRIMARY KEY,
    total_visits BIGINT NOT NULL DEFAULT 0,
    updated_at TIMESTAMPTZ DEFAULT now()
);

INSERT INTO public.site_stats (key, total_visits)
VALUES ('pongrad_hub', 0)
ON CONFLICT (key) DO NOTHING;

ALTER TABLE public.site_stats ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can view site stats" ON public.site_stats;
CREATE POLICY "Public can view site stats"
ON public.site_stats FOR SELECT
USING (true);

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

GRANT EXECUTE ON FUNCTION public.increment_site_visits(TEXT) TO anon, authenticated;
