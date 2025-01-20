# team02

**B6500900 ธนวิทย์ ยางงาม** ˚˖𓍢ִ໋🌷͙֒✧˚.🎀༘⋆

**B6509293 ปาริชาต สุจริต** ୭🧷✧˚.ᵎᵎ 🎀

**B6509712 ณัฐภูมิ อุปมัย** 🦋🌸🧸 ´• ˕ • ₎ა🌸🧸

**B6524951 สิรภัทร เพ็งจันทร์** 🐱🐈🐈‍⬛(^ .‿. ^)

**B6534554 ณิชา นันกระโทก** ૮˶︶^︶˶ა🧸🐇<3

Step การ Pull และ Push Code
Clone โปรเจกต์จาก GitHub (ครั้งแรก)
ใช้คำสั่งนี้เพื่อดาวน์โหลดโปรเจกต์ลงในเครื่องของคุณ:

bash
Copy
Edit
git clone https://github.com/sut67/team02.git
cd team02
Pull Code ก่อนเริ่มแก้ไข
เพื่ออัปเดตโค้ดในเครื่องของคุณให้ตรงกับรีโมท:

bash
Copy
Edit
git pull origin main
สร้าง Branch ใหม่สำหรับงานของตัวเอง
เพื่อป้องกันการแก้ไขไฟล์ใน Branch หลักโดยตรง:

bash
Copy
Edit
git checkout -b your-branch-name
แก้ไขไฟล์ที่ต้องการ

เพิ่มไฟล์ที่แก้ไขแล้วเข้าสู่ Staging Area

bash
Copy
Edit
git add .
Commit การแก้ไขของคุณ

bash
Copy
Edit
git commit -m "ข้อความอธิบายการเปลี่ยนแปลง"
Push การแก้ไขไปยัง Remote Repository
หากคุณสร้าง Branch ใหม่:

bash
Copy
Edit
git push origin your-branch-name
หากแก้ไขใน main Branch (ไม่แนะนำ):

bash
Copy
Edit
git push origin main
สร้าง Pull Request (PR) ใน GitHub

ไปที่หน้า Repository ใน GitHub
คลิก Pull Requests
คลิกปุ่ม New Pull Request
เลือก Branch ของคุณ และเขียนคำอธิบายการเปลี่ยนแปลง
ให้เพื่อนตรวจสอบโค้ด (Review)
หลังจากสร้าง PR ให้ทีมตรวจสอบโค้ดก่อน Merge เข้าสู่ main Branch
