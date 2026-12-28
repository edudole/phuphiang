LP360 FAST V5.1 — ภูเพียง
เว็บไซต์ฉบับเต็ม ปรับจากแม่แบบตามรายละเอียด Excel

โครงสร้าง: อำเภอ 1 + ตำบล/ศูนย์ 8 + ห้องสมุด 1 + User 8
อำเภอ: /index.html
ห้องสมุด: /library/index.html

User | SEO_TITLE และ SEO_DESCRIPTION | เว็บไซต์ | หน้า User
user1 | ศกร.ระดับตำบลท่าน้าว | /thanao/index.html | /user/1.html
user2 | ศกร.ระดับตำบลนาปัง | /napang/index.html | /user/2.html
user3 | ศกร.ระดับตำบลน้ำเกี๋ยน | /namkian/index.html | /user/3.html
user4 | ศกร.ระดับตำบลม่วงตึ๊ด | /muangtuet/index.html | /user/4.html
user5 | ศกร.ระดับตำบลฝายแก้ว | /faikaeo/index.html | /user/5.html
user6 | ศกร.ระดับตำบลเมืองจัง | /mueangchang/index.html | /user/6.html
user7 | ศกร.ระดับตำบลน้ำแก่น | /namkaen/index.html | /user/7.html
user8 | ศศช.บ้านดงป่าสัก | /dongphasak/index.html | /user/8.html

การตั้งค่า URL
- sites-config.js: USER_PAGES[1–8].EXEC_URL = Excel E2:E9; SITES.STUDENT_PROFILE_EXEC_URL = คอลัมน์ E
- SITES.MAIN_EXEC_URL = คอลัมน์ F; สำหรับตำบลทั้ง 8 และห้องสมุดให้เว้นเป็น "" เพื่อระบุภายหลัง
- APP_CONFIG.EXEC_URL และ API_URL เป็น alias ของ MAIN_EXEC_URL สำหรับ API เว็บไซต์ตามโครงสร้างเดิม
- ห้องสมุด: MAIN_EXEC_URL และ STUDENT_PROFILE_EXEC_URL ว่าง
- อำเภอ: STUDENT_PROFILE_EXEC_URL = E12; MAIN_EXEC_URL = F12
- SEO_TITLE และ SEO_DESCRIPTION ใช้ข้อความจากคอลัมน์ C ตรงตาม Excel
- AUX_EXEC_URLS ยังว่าง (ไม่มีข้อมูลใน Excel); follow.html, login1801a.html, check-registrar.html และ check-leader.html ใช้ BACKOFFICE_EXEC_URL จากส่วนนี้ โดยคงพารามิเตอร์เดิมไว้
- ไม่มีข้อมูลโดเมนใหม่ จึงนำ CNAME เดิมออก ให้กำหนดโดเมนจริงใน GitHub Pages ภายหลัง
- รายชื่อ User และรายละเอียดเว็บไซต์ดึงจาก Apps Script/Google Sheets ตามระบบเดิม ต้องกำหนดฐานข้อมูลปลายทางให้ถูกต้อง

การติดตั้ง
1. แตก ZIP แล้วนำไฟล์และโฟลเดอร์ทั้งหมดภายใน phuphiang-main ไปวางใน Repository ใหม่ รวม .github และ tools
2. ตั้งค่า Settings > Pages > Build and deployment > Source: GitHub Actions
3. Commit และ Push branch main จากนั้นตรวจสอบ workflow LP360 FAST V5.1 - Publish Pages
4. เปิด sites-config.js เพื่อระบุ URL ที่ยังว่างตามที่ได้รับภายหลัง

การตั้งค่า Cache แยกทุกเว็บไซต์โดยใช้ PHUPHIANG; หน้าแรกยังคง snapshot null เพื่อให้สร้างจากข้อมูลใหม่
การตรวจสอบ: ดู STRUCTURE-VALIDATION.txt
ยังไม่ได้เรียก Apps Script จริงหรือ deploy GitHub Pages
