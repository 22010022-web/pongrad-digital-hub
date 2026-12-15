-- ============================================================================
-- PONGRAD DIGITAL HUB — ตารางจัดการภาพสไลด์หน้าแรก (School Showcase Slider)
-- นำสคริปต์นี้ไปรันใน Supabase SQL Editor ได้ทันที (ไม่กระทบตารางเดิม)
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.hub_slides (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    subtitle TEXT NOT NULL DEFAULT '',
    badge TEXT NOT NULL DEFAULT 'บรรยากาศโรงเรียน',
    image_url TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_hub_slides_sort_order
    ON public.hub_slides (sort_order ASC, created_at ASC);

ALTER TABLE public.hub_slides ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can view active hub slides" ON public.hub_slides;
DROP POLICY IF EXISTS "Authenticated admins can manage hub slides" ON public.hub_slides;

CREATE POLICY "Public can view active hub slides"
ON public.hub_slides FOR SELECT
USING (is_active = true);

CREATE POLICY "Authenticated admins can manage hub slides"
ON public.hub_slides FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

INSERT INTO public.hub_slides (title, subtitle, badge, image_url, sort_order)
SELECT v.title, v.subtitle, v.badge, v.image_url, v.sort_order
FROM (VALUES
    ('บรรยากาศโรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)', 'สถานศึกษาแห่งความภูมิใจกว่า 102 ปี ร่มรื่น ปลอดภัย และเปี่ยมด้วยความร่วมมือจากวัดและชุมชน', 'บรรยากาศโรงเรียน', '/images/slides/slide-campus.jpg', 1),
    ('ก้าวสู่โรงเรียนยุคดิจิทัล (PONGRAD DIGITAL HUB)', 'ยกระดับการบริหารจัดการและการเรียนรู้ด้วยเทคโนโลยีสารสนเทศครบวงจรเพื่อครูและนักเรียน', 'นวัตกรรมดิจิทัล', '/images/slides/slide-digital.jpg', 2),
    ('โรงเรียนวิถีพุทธ • สร้างคนดีเหนือสิ่งอื่นใด', 'ปลูกฝังคุณธรรม จริยธรรม และดำเนินชีวิตตามหลักไตรสิกขาอย่างมีความสุขและยั่งยืน', 'โรงเรียนวิถีพุทธ', '/images/slides/slide-buddhist-way.jpg', 3)
) AS v(title, subtitle, badge, image_url, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM public.hub_slides LIMIT 1);

NOTIFY pgrst, 'reload schema';
