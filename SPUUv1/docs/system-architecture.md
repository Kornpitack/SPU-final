# FreshEcoCleanFuture — เอกสารโครงสร้างระบบ

## 1. เครื่องมือที่ใช้พัฒนา

| หมวด | เครื่องมือ | เวอร์ชัน | รายละเอียด |
|------|-----------|----------|------------|
| **ภาษา Frontend** | HTML5, CSS3, JavaScript (ES6+) | — | โครงสร้างหน้าเว็บ, สไตล์, และลอจิกการทำงาน |
| **CSS Design System** | Vanilla CSS + CSS Custom Properties | CSS3 | สร้าง Design Tokens, Theme System, Responsive Layout |
| **Authentication** | Firebase Authentication | v9.23.0 | ระบบสมัครสมาชิก/เข้าสู่ระบบด้วย Email/Password |
| **Database** | Firebase Cloud Firestore | v9.23.0 | ฐานข้อมูล NoSQL แบบ Real-time |
| **Offline Storage** | Web localStorage API | — | เก็บข้อมูลออฟไลน์สำรอง |
| **กราฟ/แผนภูมิ** | Chart.js | v4.4.1 | แสดงกราฟ Carbon Footprint รายสัปดาห์/หมวดหมู่ |
| **Game Rendering** | HTML5 Canvas API | — | วาดแผนที่เมืองจำลอง 2D, ตัวละคร, Animation |
| **Typography** | Google Fonts | — | Outfit (Display), Inter (Body), Press Start 2P (Pixel) |
| **Hosting** | GitHub Pages | — | Deploy เว็บไซต์แบบ Static Site |
| **Version Control** | Git + GitHub | — | จัดการเวอร์ชันโค้ดและทำงานร่วมกัน |
| **Code Editor** | Visual Studio Code | — | เขียนและแก้ไขโค้ด |

---

## 2. โครงสร้างไฟล์โปรเจกต์ (File Structure)

```
FreshEcoCleanFuture/
├── index.html              ← หน้าสมัครสมาชิก/เข้าสู่ระบบ
├── dashboard.html          ← Feature 5: Dashboard สรุปผล
├── map.html                ← Feature 1: แผนที่เสมือนจริง
├── receipt-scan.html       ← Feature 2: สแกนใบเสร็จ
├── daily-log.html          ← Feature 3: บันทึกประจำวัน
├── advice.html             ← Feature 4: คำแนะนำลดคาร์บอน
├── alerts.html             ← Feature 6: แจ้งเตือนชุมชน
│
├── css/
│   ├── variables.css       ← Design Tokens (สี, ฟอนต์, ขนาด)
│   ├── global.css          ← Global Styles, Reset, Utilities
│   ├── header.css          ← สไตล์ Header Navigation
│   ├── footer.css          ← สไตล์ Footer
│   ├── signup.css          ← สไตล์หน้าสมัครสมาชิก
│   ├── dashboard.css       ← สไตล์ Dashboard
│   ├── map.css             ← สไตล์แผนที่
│   ├── receipt.css         ← สไตล์สแกนใบเสร็จ
│   ├── daily-log.css       ← สไตล์บันทึกประจำวัน
│   ├── advice.css          ← สไตล์ภารกิจ
│   └── alerts.css          ← สไตล์แจ้งเตือนชุมชน
│
├── js/
│   ├── firebase-config.js  ← ตั้งค่า Firebase (Auth + Firestore)
│   ├── components.js       ← โหลด Header/Footer + Toast + XP System
│   ├── gamification.js     ← ระบบ Gamification (XP, Level, Coins, Badge)
│   ├── auth.js             ← ลอจิกสมัคร/เข้าสู่ระบบ + Profile Wizard
│   ├── avatar.js           ← ระบบสร้างตัวละคร Avatar
│   ├── dashboard.js        ← ลอจิก Dashboard + Chart.js
│   ├── map.js              ← Game Engine แผนที่ 2D (Canvas)
│   ├── receipt-scan.js     ← ลอจิก OCR + Carbon Calculator
│   ├── daily-log.js        ← ลอจิกบันทึกประจำวัน
│   ├── advice.js           ← ลอจิก Quest System
│   └── alerts.js           ← ลอจิกแจ้งเตือนชุมชน
│
├── components/
│   ├── header.html         ← HTML Component Header
│   └── footer.html         ← HTML Component Footer
│
└── docs/
    └── system-architecture.md  ← เอกสารนี้
```

---

## 3. System Architecture Diagram

```
┌──────────────────────────────────────────────────────────┐
│                    👤 ผู้ใช้งาน (User)                      │
│                   เปิดเว็บผ่าน Browser                      │
└──────────────────────┬───────────────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────────────┐
│              🌐 Frontend (Client-Side)                    │
│                                                          │
│   HTML5 + CSS3 + JavaScript (ES6+)                       │
│                                                          │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐       │
│  │index    │ │dashboard│ │map      │ │receipt  │       │
│  │.html    │ │.html    │ │.html    │ │-scan    │       │
│  │สมัคร/   │ │Dashboard│ │แผนที่    │ │.html    │       │
│  │ล็อกอิน  │ │สรุปผล   │ │เสมือน   │ │สแกนใบ  │       │
│  └─────────┘ └─────────┘ └─────────┘ │เสร็จ    │       │
│  ┌─────────┐ ┌─────────┐             └─────────┘       │
│  │daily-   │ │advice   │ ┌─────────┐                    │
│  │log.html │ │.html    │ │alerts   │                    │
│  │บันทึก   │ │ภารกิจ   │ │.html    │                    │
│  │ประจำวัน │ │ลดคาร์บอน│ │แจ้งเตือน│                    │
│  └─────────┘ └─────────┘ └─────────┘                    │
│                                                          │
│  ┌──────────────────────────────────────────────┐       │
│  │          🎮 Gamification Engine               │       │
│  │   XP System │ Level Up │ Coins │ Badges      │       │
│  │   Quest System │ Streak Tracking              │       │
│  └──────────────────────────────────────────────┘       │
│                                                          │
│  ┌──────────────────────────────────────────────┐       │
│  │          🗺️ Game Map Engine (Canvas 2D)       │       │
│  │   Tile Rendering │ Character Movement         │       │
│  │   Camera System │ Minimap │ Issue Markers     │       │
│  └──────────────────────────────────────────────┘       │
└──────────┬──────────────────────┬────────────────────────┘
           │                      │
           ▼                      ▼
┌─────────────────────┐  ┌─────────────────────┐
│  ☁️ Firebase          │  │  💾 localStorage      │
│                       │  │                       │
│  ┌─────────────────┐ │  │  • ข้อมูลผู้ใช้        │
│  │ Authentication  │ │  │  • บันทึกประจำวัน     │
│  │ Email/Password  │ │  │  • ข้อมูลใบเสร็จ       │
│  └─────────────────┘ │  │  • ภารกิจที่ทำสำเร็จ    │
│  ┌─────────────────┐ │  │  • รายงานสิ่งแวดล้อม   │
│  │ Cloud Firestore │ │  │  • XP / Coins / Level │
│  │ NoSQL Database  │ │  │                       │
│  └─────────────────┘ │  │  (Offline Fallback)   │
└─────────────────────┘  └─────────────────────┘
```

---

## 4. System Flowchart (ลำดับการทำงาน)

```
                    ┌─────────┐
                    │ เริ่มต้น │
                    └────┬────┘
                         │
                         ▼
               ┌──────────────────┐
               │ เปิดหน้าเว็บไซต์  │
               │   index.html     │
               └────────┬─────────┘
                        │
                        ▼
                ┌───────────────┐
                │ เคยสมัครแล้ว?  │
                └───┬───────┬───┘
                    │       │
              ไม่ใช่│       │ใช่
                    ▼       ▼
          ┌────────────┐ ┌──────────┐
          │ สมัครสมาชิก │ │เข้าสู่ระบบ│
          │ Firebase    │ │Firebase  │
          │ Auth        │ │Auth      │
          └──────┬─────┘ └────┬─────┘
                 │            │
                 ▼            │
        ┌──────────────┐      │
        │ ตั้งค่าโปรไฟล์ │      │
        │ • การเดินทาง  │      │
        │ • ไฟฟ้า       │      │
        │ • สร้างตัวละคร │      │
        └──────┬───────┘      │
               │              │
               ▼              ▼
        ┌─────────────────────────┐
        │    📊 Dashboard          │
        │  ดูสถิติ / กราฟ / Badge  │
        └──────────┬──────────────┘
                   │
       ┌───────────┼───────────────────────┐
       │           │           │           │
       ▼           ▼           ▼           ▼
  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐
  │Feature 1│ │Feature 2│ │Feature 3│ │Feature 4│
  │🗺️ แผนที่│ │📸 สแกน  │ │📝 บันทึก│ │⚔️ ภารกิจ│
  │เสมือน   │ │ใบเสร็จ  │ │ประจำวัน │ │ลดคาร์บอน│
  └────┬────┘ └────┬────┘ └────┬────┘ └────┬────┘
       │           │           │           │
       ▼           ▼           ▼           ▼
  ┌──────────────────────────────────────────────┐
  │         🎮 Gamification System                │
  │                                               │
  │  บันทึกข้อมูล → คำนวณ Carbon → ได้ XP        │
  │                      ↓                        │
  │           XP ครบ → Level Up → ได้ Coins       │
  │                      ↓                        │
  │           ทำภารกิจครบ → ปลดล็อค Badge         │
  └───────────────────────┬───────────────────────┘
                          │
                          ▼
               ┌────────────────────┐
               │  💾 บันทึกข้อมูล     │
               │  localStorage +    │
               │  Firebase Firestore│
               └────────────────────┘
```

---

## 5. Data Flow ของแต่ละ Feature

### Feature 1: แผนที่เสมือนจริง
```
User Input (Arrow/WASD) → Canvas Game Loop → Render Tiles + Character
                                           → ตรวจจับ Proximity กับจุดปัญหา
                                           → แสดง Issue Detail Modal
                                           → รับภารกิจ → เก็บลง localStorage
```

### Feature 2: สแกนใบเสร็จ
```
Upload รูปใบเสร็จ → AI ตรวจจับสินค้า → จับคู่กับ Carbon Database (20 รายการ)
                                      → คำนวณ Carbon Footprint รวม
                                      → แนะนำสินค้าทางเลือก
                                      → บันทึก + ให้ XP
```

### Feature 3: บันทึกประจำวัน
```
เลือก อาหาร/เดินทาง/ไฟฟ้า → คำนวณ Carbon แต่ละหมวด → แสดง Summary
                                                       → พยากรณ์รายสัปดาห์/เดือน
                                                       → บันทึก + ให้ XP + อัปเดต Streak
```

### Feature 4: คำแนะนำลดคาร์บอน
```
โหลดข้อมูลรายวัน → วิเคราะห์พฤติกรรม → จัดอันดับกิจกรรมลดคาร์บอน
                                       → แสดง Quest Board (12 ภารกิจ, 4 ระดับ)
                                       → ตรวจสอบเงื่อนไข → รับรางวัล XP + Coins
```

### Feature 5: Dashboard
```
โหลด User Data → แสดง Stats (Level, Carbon, Streak, Quests)
               → สร้างกราฟ Chart.js (Weekly + Category)
               → แสดง Badge Showcase
               → Quick Actions ไปหน้าต่างๆ
```

### Feature 6: แจ้งเตือนชุมชน
```
แสดง Alert Feed → ผู้ใช้ยืนยันรายงาน (+5 XP)
               → ส่งรายงานใหม่ (ประเภท + สถานที่ + รายละเอียด + รูป)
               → บันทึก localStorage + ให้ XP
               → อัปเดต Leaderboard
```

---

## 6. เทคโนโลยีหลักที่ใช้

### Frontend
- **HTML5**: โครงสร้างหน้าเว็บ Semantic
- **CSS3**: Custom Properties, Flexbox, Grid, Animation, Media Queries
- **JavaScript ES6+**: Modules, Arrow Functions, Template Literals, Async/Await
- **Canvas API**: วาดกราฟิก 2D สำหรับแผนที่จำลอง

### Backend & Database
- **Firebase Authentication**: ระบบยืนยันตัวตนด้วย Email/Password
- **Cloud Firestore**: ฐานข้อมูล NoSQL แบบ Real-time สำหรับเก็บข้อมูลผู้ใช้
- **localStorage**: เก็บข้อมูลฝั่ง Client สำหรับโหมดออฟไลน์

### Libraries
- **Chart.js v4.4.1**: สร้างกราฟแท่งและกราฟโดนัท
- **Firebase SDK v9.23.0**: เชื่อมต่อ Firebase Services

### Deployment
- **GitHub Pages**: Static site hosting ฟรี
- **Git**: Version control
