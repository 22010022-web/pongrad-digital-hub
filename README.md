# PONGRAD DIGITAL HUB
เว็บไซต์ทางการและศูนย์รวมระบบสารสนเทศดิจิทัล **โรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)** สังกัด สพป.จันทบุรี เขต 1

## Tech Stack
- **Next.js 15 (App Router)** + **TypeScript**
- **Tailwind CSS v4** + Google Fonts (`Prompt`, `Sarabun`) + `lucide-react`
- **Supabase** (PostgreSQL + Row Level Security + Supabase Auth)
- **Vercel** Ready

## ขั้นตอนการติดตั้งและใช้งาน

### 1. ติดตั้งแพ็กเกจ
```bash
npm install
```

### 2. ตั้งค่าฐานข้อมูล Supabase
1. เปิดโปรเจกต์บน [Supabase](https://supabase.com/) ไปที่ **SQL Editor**
2. คัดลอกคำสั่งในไฟล์ `supabase/schema.sql` แล้วกด **Run** เพื่อสร้างตาราง `hub_projects`, RLS Policies และข้อมูลตั้งต้นทั้ง 9 ระบบ
3. สร้างบัญชีผู้ดูแลระบบที่ **Authentication → Users → Add User** (Email + Password)
4. คัดลอกไฟล์ `.env.local.example` เป็น `.env.local` แล้วใส่ค่าจาก **Project Settings → API**:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

> **หมายเหตุ:** หากยังไม่ได้ตั้งค่า `.env.local` เว็บไซต์ยังคงทำงานได้ในโหมดทดสอบ (แสดงข้อมูลเริ่มต้นทั้ง 9 ระบบ และเก็บการแก้ไขชั่วคราวในเบราว์เซอร์)

### 3. รันบนเครื่อง (Development)
```bash
npm run dev
```
เปิดเบราว์เซอร์ไปที่ `http://localhost:3000` (หน้าเข้าสู่ระบบผู้ดูแลโดยตรง: `http://localhost:3000/admin/login`)

### 4. Deploy บน Vercel
1. Push โปรเจกต์ขึ้น GitHub แล้ว Import เข้า [Vercel](https://vercel.com/)
2. เพิ่ม Environment Variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`) ในหน้า Settings ของ Vercel
3. กด Deploy
