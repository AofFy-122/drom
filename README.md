# Horganice 🏢

**Horganice** คือ ระบบจัดการหอพักและอพาร์ทเมนต์แบบครบวงจร (Next-Gen Property Management) ที่ออกแบบมาเพื่อช่วยให้เจ้าของหอพักสามารถบริหารจัดการผู้เช่า บิลค่าเช่า และการแจ้งซ่อมได้อย่างมีประสิทธิภาพและทันสมัย

**Horganice** is an all-in-one dormitory and property management system designed to help building owners seamlessly manage tenants, automate billing, and track maintenance requests.

## ✨ Features / ความสามารถหลัก

- **Dashboard & Analytics**: สรุปภาพรวมรายได้และสถานะของห้องพัก (Revenue Overview)
- **Tenant Management**: จัดการข้อมูลผู้เช่าและการเข้าพัก
- **Billing & Invoices**: ระบบจัดการบิลค่าเช่า ค่าน้ำ ค่าไฟ และติดตามสถานะการชำระเงินแบบอัตโนมัติ
- **Maintenance Tracking**: ระบบแจ้งซ่อมและติดตามสถานะการปฏิบัติงาน (เช่น แอร์เสีย, น้ำรั่ว)
- **Multilingual Support**: รองรับการใช้งาน 2 ภาษา (ภาษาไทย และ ภาษาอังกฤษ)

## 🛠️ Tech Stack / เทคโนโลยีที่ใช้

- **Frontend Framework**: [Next.js](https://nextjs.org/) (App Router, React 19)
- **Styling**: Vanilla CSS & CSS Modules (Modern & Glassmorphism Design)
- **Backend & Database**: [Supabase](https://supabase.com/) (PostgreSQL & Authentication)

## 🚀 Getting Started / วิธีการติดตั้งและรันโปรเจค

### Prerequisites
- Node.js (v18 or newer)
- npm, yarn, pnpm, or bun

### Installation

1. Clone repository (หากมี URL ของ Git):
```bash
git clone <repository-url>
cd horganice
```

2. ติดตั้ง Dependencies:
```bash
npm install
# or
yarn install
```

3. ตั้งค่า Environment Variables:
สร้างไฟล์ `.env.local` ในโฟลเดอร์หลักของโปรเจค และใส่ค่า API Key ของ Supabase:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. รัน Development Server:
```bash
npm run dev
# or
yarn dev
```

5. เปิดเบราว์เซอร์และไปที่ [http://localhost:3000](http://localhost:3000) เพื่อดูผลลัพธ์

## 📂 Project Structure / โครงสร้างโปรเจคที่สำคัญ

- `/app` - Next.js App Router (หน้าเว็บ, Layouts และเส้นทางต่างๆ)
- `/components` - React components ที่สามารถนำไปใช้ซ้ำได้
- `/contexts` - React Context (เช่น Language Context สำหรับเปลี่ยนภาษา)
- `/lib` - ฟังก์ชันช่วยเหลือ (Utility functions)
- `/public` - ไฟล์ Static เช่น รูปภาพ, ไอคอน
- `/services` - ไฟล์สำหรับการเชื่อมต่อ API และฐานข้อมูลภายนอก (Supabase)
- `/styles` - ไฟล์ CSS หลัก และ CSS Modules สำหรับแต่ละหน้า

## 🤝 การสนับสนุน (Contributing)
หากต้องการร่วมพัฒนา สามารถทำการ Fork และส่ง Pull Request มาได้เลย!

## 📄 License
This project is licensed under the MIT License.
