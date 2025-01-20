# team02

**B6500900 ธนวิทย์ ยางงาม** ˚˖𓍢ִ໋🌷͙֒✧˚.🎀༘⋆

**B6509293 ปาริชาต สุจริต** ୭🧷✧˚.ᵎᵎ 🎀

**B6509712 ณัฐภูมิ อุปมัย** 🦋🌸🧸 ´• ˕ • ₎ა🌸🧸

**B6524951 สิรภัทร เพ็งจันทร์** 🐱🐈🐈‍⬛(^ .‿. ^)

**B6534554 ณิชา นันกระโทก** ૮˶︶^︶˶ა🧸🐇<3

Step การ Pull และ Push Code
ตั้งค่า Git ครั้งแรก (สำหรับผู้ที่ยังไม่ได้ตั้งค่า)

      git config --global user.name "Your Name"
      git config --global user.email "YourEmail@example.com"
      
Clone โปรเจกต์จาก GitHub (ครั้งแรก)
ใช้คำสั่งนี้เพื่อดาวน์โหลดโปรเจกต์ลงในเครื่องของคุณ:

git clone https://github.com/sut67/team02.git
cd team02
Pull Code ก่อนเริ่มแก้ไข (ดึงโค้ดล่าสุดจาก Remote Repository)

เพื่ออัปเดตโค้ดในเครื่องของคุณให้ตรงกับรีโมท:

git pull origin main


สร้าง Branch ใหม่สำหรับงานของตัวเอง 
เพื่อป้องกันการแก้ไขไฟล์ใน Branch หลักโดยตรง:

git checkout -b your-branch-name


เพิ่มไฟล์ที่แก้ไขแล้วเข้าสู่ Staging Area
ใช้คำสั่งนี้เพื่อเพิ่มไฟล์ที่แก้ไข:

git add .


Commit การแก้ไขของคุณ
เพิ่มข้อความสำหรับการ Commit:

git commit -m "ข้อความอธิบายการเปลี่ยนแปลง"


Push การแก้ไขไปยัง Remote Repository
git push origin your-branch-name

หากแก้ไขใน main Branch (ไม่แนะนำ):
git push origin main


สร้าง Pull Request (PR) ใน GitHub
ไปที่หน้า Repository ใน GitHub
คลิก Pull Requests
คลิกปุ่ม New Pull Request
เลือก Branch ของคุณ และเขียนคำอธิบายการเปลี่ยนแปลง
ให้เพื่อนตรวจสอบโค้ด (Review)
หลังจากสร้าง PR ให้ทีมตรวจสอบโค้ดก่อน Merge เข้าสู่ main Branch

หมายเหตุ
Pull ก่อนทุกครั้ง ก่อนเริ่มแก้ไขโค้ดเพื่อหลีกเลี่ยง Conflict
หากเจอ Conflict ระหว่าง Merge ให้แก้ไขไฟล์ที่มีปัญหา และทำการ Commit ใหม่
