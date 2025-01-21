# team02

**B6500900 ธนวิทย์ ยางงาม** ˚˖𓍢ִ໋🌷͙֒✧˚.🎀༘⋆

**B6509293 ปาริชาต สุจริต** ୭🧷✧˚.ᵎᵎ 🎀

**B6509712 ณัฐภูมิ อุปมัย** 🦋🌸🧸 ´• ˕ • ₎ა🌸🧸

**B6524951 สิรภัทร เพ็งจันทร์** 🐱🐈🐈‍⬛(^ .‿. ^)

**B6534554 ณิชา นันกระโทก** ૮˶︶^︶˶ა🧸🐇<3

# Step การ Pull และ Push Code
*สิ่งที่ต้องติดตั้ง*
npm install
npm install ...

1. Clone โปรเจกต์จาก GitHub (ครั้งแรก) ใช้คำสั่งนี้เพื่อดาวน์โหลดโปรเจกต์:
git clone https://github.com/sut67/team02.git
cd team02

2. Pull Code ก่อนเริ่มแก้ไข เพื่ออัปเดตโค้ดในเครื่องให้ตรงกับรีโมท:
git pull origin main

3. สร้าง Branch ใหม่สำหรับงานของตัวเอง เพื่อป้องกันการแก้ไขไฟล์ใน Branch หลักโดยตรง:
git checkout -b your-branch-name

4. แก้ไขไฟล์ที่ต้องการ

5. เพิ่มไฟล์ที่แก้ไขแล้วเข้าสู่ Staging Area ใช้คำสั่งนี้เพื่อเพิ่มไฟล์ทั้งหมดที่แก้ไข:
git add .

6. Commit การแก้ไข เพิ่มข้อความอธิบายสำหรับการ Commit:
git commit -m "ข้อความอธิบายการเปลี่ยนแปลง"
กรณี ปิดtask git commit -m "ข้อความอธิบายการเปลี่ยนแปลง - close #b"

8. Push การแก้ไขไปยัง Remote Repository หากสร้าง Branch ใหม่:
git push origin your-branch-name
หากแก้ไขใน main Branch (ไม่แนะนำ):
git push origin main

9. สร้าง Pull Request (PR) ใน GitHub ไปที่หน้า Repository ใน GitHub คลิก Pull Requests คลิกปุ่ม New Pull Request เลือก Branch ของคุณ และเขียนคำอธิบายการเปลี่ยนแปลง

10. ให้เพื่อนตรวจสอบโค้ด (Review) หลังจากสร้าง PR ให้ทีมตรวจสอบโค้ดก่อน Merge เข้าสู่ main Branch

หมายเหตุ: Pull ก่อนทุกครั้ง ก่อนเริ่มแก้ไขโค้ดเพื่อหลีกเลี่ยง Conflict หากเจอ Conflict ระหว่าง Merge ให้แก้ไขไฟล์ที่มีปัญหา และทำการ Commit ใหม่

