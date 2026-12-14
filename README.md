<h1 align="center">🏢 StayEase</h1>

<p align="center"><b>ระบบจัดการอะพาร์ตเมนต์</b><br /><i>Apartment Management System</i></p>

<p align="center">
  <img src="https://img.shields.io/badge/Go-00ADD8?style=for-the-badge&logo=go&logoColor=white" alt="Go" />
  <img src="https://img.shields.io/badge/Gin-008ECF?style=for-the-badge&logo=gin&logoColor=white" alt="Gin" />
  <img src="https://img.shields.io/badge/React-0891b2?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
</p>

<p align="center">
  โปรเจกต์กลุ่มวิชา <b>ENG23 3032 Software Engineering</b> (ทีม T02)<br />
  สาขาวิศวกรรมคอมพิวเตอร์ มหาวิทยาลัยเทคโนโลยีสุรนารี ภาคเรียนที่ 2 ปีการศึกษา 2567
</p>

---

## 📌 ภาพรวมโปรเจกต์

**StayEase** คือระบบจัดการอะพาร์ตเมนต์ที่ช่วยลดภาระงานของผู้ดูแลหอพัก และเพิ่มความสะดวกให้ผู้พักอาศัย ครอบคลุมตั้งแต่

- 🛏️ จัดการห้องพักและพื้นที่ส่วนกลาง
- 📝 ทำสัญญาเช่า
- 🧮 คำนวณค่าใช้จ่ายรายเดือนและออกบิล PDF
- 💳 ชำระเงินออนไลน์พร้อมตรวจสอบสลิป
- 📦 รับพัสดุ และ 🛠️ แจ้งบริการหอพัก
- 📢 แจ้งข่าวสารและแจ้งเตือน
- 🧾 เบิกอุปกรณ์ของพนักงาน

ทีมพัฒนาด้วยกระบวนการแบบ **Scrum** แบ่งงานเป็น Sprint พร้อมเอกสาร Product Backlog, Risk, Use Case, Class / Communication Diagram, Estimation (Use Case Points), Burndown Chart และ UAT

### 👤 บทบาทผู้ใช้งาน

| บทบาท | สิ่งที่ทำได้ |
|-------|-------------|
| 🧑‍💼 ผู้ดูแลหอพัก | จัดการห้อง ทำสัญญา ออกบิล ตรวจสอบการชำระเงิน มอบหมายงาน |
| 👷 พนักงาน | เบิกของ บันทึกพัสดุ ทำงานบริการที่ได้รับมอบหมาย |
| 🏠 ผู้พักอาศัย | ดูและชำระบิล จองพื้นที่ส่วนกลาง รับพัสดุ แจ้งขอบริการ อ่านข่าวสาร |

---

## 👩‍💻 ส่วนที่รับผิดชอบ

> [!NOTE]
> รับผิดชอบ **2 ระบบย่อย** คือ **ระบบทำสัญญาเช่า (Contract)** และ **ระบบชำระเงิน (Payment)** ซึ่งเชื่อมต่อกันในวงจรของผู้พักอาศัย ตั้งแต่เข้าพักจนถึงชำระค่าใช้จ่ายรายเดือน

### 📝 1. ระบบทำสัญญาเช่า (Contract)

ผู้ดูแลหอพักใช้บันทึกสัญญาเช่าของผู้พักอาศัยลงฐานข้อมูลอย่างถูกต้อง และสร้างไฟล์ PDF สัญญาจากข้อมูลที่บันทึก

| | ฟีเจอร์ | รายละเอียด |
|---|---------|-----------|
| ➕ | สร้างสัญญา | เลือกผู้พักอาศัย ห้องพัก ประเภทสัญญา วันที่เริ่มสัญญา เงินประกัน |
| 🪪 | แนบเอกสาร | อัปโหลดรูปสำเนาบัตรประชาชน และเก็บลายเซ็นของผู้พักอาศัย |
| 📄 | สร้าง PDF | สร้างไฟล์สัญญาเช่า (PDF) จากข้อมูลที่บันทึกและแสดงบนหน้าจอ |
| ✏️ | แก้ไขสัญญา | แก้ไขข้อมูลสัญญาและข้อมูลส่วนตัวของผู้พักอาศัย |
| 🗑️ | ลบสัญญา | ลบสัญญาพร้อมข้อความยืนยันก่อนลบ |
| 🚪 | อัปเดตสถานะห้อง | เมื่อทำสัญญาสำเร็จ ห้องพักเปลี่ยนสถานะเป็น "ไม่ว่าง" |
| ✅ | ตรวจสอบข้อมูล | ข้อมูลที่จำเป็น (ประเภทสัญญา ห้องพัก วันที่เริ่ม รูปบัตรประชาชน ผู้เช่า) ต้องกรอกครบก่อนบันทึก |

![หน้าจอจัดการสัญญาเช่า](https://github.com/user-attachments/assets/2b0b708e-4bbb-4e23-a07f-6c653accb30f)

![หน้าจอรายละเอียดสัญญาเช่า](https://github.com/user-attachments/assets/15832e68-5709-4b39-a61b-3cbf90920da9)


### 💳 2. ระบบชำระเงิน (Payment)

ผู้พักอาศัยชำระบิลออนไลน์ผ่าน QR Code ของธนาคารและแนบสลิป ส่วนผู้ดูแลหอพักตรวจสอบสลิปและยืนยันสถานะ

| | ฟีเจอร์ | รายละเอียด |
|---|---------|-----------|
| 🧾 | ดูบิลที่ต้องชำระ | ดึงข้อมูลบิลจากระบบทำบิล แสดงยอดที่ต้องชำระ |
| 📱 | ชำระผ่าน QR Code | แสดง QR Code ของธนาคารสำหรับโอนเงิน |
| 📎 | แนบสลิป | ผู้พักอาศัยอัปโหลดสลิปและกดยืนยันการชำระเงิน |
| 🔍 | ตรวจสอบสลิป | ผู้ดูแลหอพักดูรายละเอียดการชำระเงินและสลิปที่แนบมา |
| ✅ / ❌ | ยืนยันหรือปฏิเสธ | เปลี่ยนสถานะเป็น "ชำระเสร็จสิ้น" หรือ "ปฏิเสธการชำระเงิน" |
| 🔄 | อัปเดตสถานะบิล | สถานะบิลในระบบอัปเดตหลังผู้ดูแลยืนยันสลิป |
| 📚 | ประวัติการชำระ | แสดงประวัติและสถานะการชำระเงิน แก้ไขหรือลบรายการได้ |

<img width="1723" height="617" alt="image" src="https://github.com/user-attachments/assets/4e895a93-751d-442e-9669-9fbb5a4cc06f" />
<img width="1726" height="746" alt="image" src="https://github.com/user-attachments/assets/a338d0d0-69ac-4bcb-9769-7369dc9a8cba" />


### 🗃️ ตารางข้อมูลของระบบที่รับผิดชอบ

| ระบบ | Entity | ข้อมูลหลัก |
|------|--------|-----------|
| 📝 สัญญาเช่า | `Contract` | วันที่เริ่ม/สิ้นสุด, เงินประกัน, รูปบัตรประชาชน, ลายเซ็น, ผู้เช่า, พนักงาน, ห้อง, ประเภท, สถานะ |
| | `ContractDocument` | ชื่อไฟล์, วันที่อัปโหลด, ที่อยู่ไฟล์, ลายเซ็น, สัญญาที่เกี่ยวข้อง |
| | `ContractType` | ชื่อประเภท, ค่าเช่ารายเดือน, ระยะเวลา (เดือน) |
| | `ContractStatus` | ยังไม่หมดสัญญา / หมดสัญญา |
| 💳 ชำระเงิน | `Payment` | วันที่ชำระ, ยอดที่ชำระ, ผู้พักอาศัย, พนักงานที่ตรวจสอบ, บิล |
| | `PaymentSlip` | ไฟล์สลิป, วันที่อัปโหลด, การชำระเงิน |
| | `Receipt` | ไฟล์ใบเสร็จ, การชำระเงิน |

### 🛠️ งานที่ทำ

- **วิเคราะห์และออกแบบ:** User Requirement / User Story, Business และ System Use Case, วิเคราะห์ Entity, Activity Diagram, Class Diagram (Analysis และ Design level), Communication Diagram และ UI Design
- **ประมาณงาน:** Use Case Points, Burndown Chart, คู่มือการใช้งาน และ UAT Requirements-Based
- **พัฒนาระบบ:** Backend (Entity, Controller, Validation) และ Frontend ของทั้ง 2 ระบบย่อย

### 🧪 UAT ที่ครอบคลุม

| ระบบ | กรณีทดสอบ |
|------|-----------|
| 📝 สัญญาเช่า | สร้างสัญญาด้วยข้อมูลครบถ้วน และตรวจ Validation ของแต่ละฟิลด์ที่จำเป็น (ประเภทสัญญา ห้องพัก วันที่เริ่มต้น รูปบัตรประชาชน ผู้เช่า) |
| 💳 ชำระเงิน | ตรวจสถานะการชำระเงิน (ผู้ดูแล) และการชำระเงิน (ผู้พักอาศัย) |

---

---

## 🧰 เทคโนโลยีที่ใช้

### Frontend

<p align="left">
<a href="https://reactjs.org/" target="_blank" rel="noreferrer"><img src="https://raw.githubusercontent.com/danielcranney/readme-generator/main/public/icons/skills/react-colored.svg" alt="React" title="React" width="36" height="36" /></a>
<a href="https://www.typescriptlang.org/" target="_blank" rel="noreferrer"><img src="https://raw.githubusercontent.com/danielcranney/readme-generator/main/public/icons/skills/typescript-colored.svg" alt="TypeScript" title="TypeScript" width="36" height="36" /></a>
</p>

<img src="https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white" alt="Vite" />
<img src="https://img.shields.io/badge/Ant_Design-0170FE?logo=antdesign&logoColor=white" alt="Ant Design" />
<img src="https://img.shields.io/badge/React_Router-CA4245?logo=reactrouter&logoColor=white" alt="React Router" />

### Backend

<p align="left">
<a href="https://go.dev/doc/" target="_blank" rel="noreferrer"><img src="https://raw.githubusercontent.com/danielcranney/readme-generator/main/public/icons/skills/go-colored.svg" alt="Go" title="Go" width="36" height="36" /></a>
</p>

<img src="https://img.shields.io/badge/Gin-008ECF?logo=gin&logoColor=white" alt="Gin" />
<img src="https://img.shields.io/badge/GORM-00ADD8" alt="GORM" />

### Tools

<p align="left">
<a href="https://git-scm.com/" target="_blank" rel="noreferrer"><img src="https://raw.githubusercontent.com/danielcranney/readme-generator/main/public/icons/skills/git-colored.svg" alt="Git" title="Git" width="36" height="36" /></a>
<a href="https://code.visualstudio.com/" target="_blank" rel="noreferrer"><img src="https://raw.githubusercontent.com/danielcranney/readme-generator/main/public/icons/skills/visualstudiocode-colored.svg" alt="VS Code" title="VS Code" width="36" height="36" /></a>
</p>

---
## 🖼️ ภาพหน้าจอ

### 📝 รายการสัญญาเช่า

<img width="700" alt="รายการสัญญาเช่า" src="https://github.com/user-attachments/assets/8697789c-4742-491e-8b6f-fb1360158ed3" />

### ➕ สร้างสัญญาเช่า

<img width="700" alt="สร้างสัญญาเช่า" src="https://github.com/user-attachments/assets/cb5b60cd-94b1-4bbc-9d76-e7d216896152" />

### 💳 หน้าชำระเงิน (QR Code)

<img width="700" alt="หน้าชำระเงิน QR Code" src="https://github.com/user-attachments/assets/08c70e92-5687-4998-8495-d42ab8a27302" />

### ✅ ตรวจสอบการชำระเงิน

<img width="700" alt="ตรวจสอบการชำระเงิน" src="https://github.com/user-attachments/assets/8c0290e0-678c-4698-b766-9cadb399f592" />

---

## 👥 ผู้จัดทำ

ทีม T02 · อาจารย์ที่ปรึกษา ดร.คมศัลล์ ศรีวิสุทธิ์

| ชื่อ | รหัสนักศึกษา | ระบบที่รับผิดชอบ |
|------|--------------|------------------|
| ธนวิทย์ ยางงาม | B6500900 | จัดการห้องพัก, พื้นที่ส่วนกลาง |
| ปาริชาต สุจริต | B6509293 | คำนวณค่าใช้จ่าย, ทำบิล |
| ณัฐภูมิ อุปมัย | B6509712 | เบิกของ, แจ้งข่าวสาร |
| สิรภัทร เพ็งจันทร์ | B6524951 | แจ้ง-รับพัสดุ, บริการหอพัก |
| ณิชา นันกระโทก ⭐ | B6534554 | ทำสัญญาเช่า, ชำระเงิน |

</picture>
</a>
</p>
