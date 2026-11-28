# Gorge Explorer

เกมเดินสำรวจแผนที่ **Gorge** ในมุมมองบุคคลที่ 3 ด้วย Three.js

## Controls
- **W / A / S / D** — เดิน
- **ลากเมาส์** — หมุนกล้อง
- **ล้อเมาส์** — ซูมกล้อง
- **Space** — กระโดด
- **Shift** — วิ่งเร็ว
- **มือถือ** — จอยสติ๊กเดิน, ปุ่มกระโดด และลากนิ้วบนฉากเพื่อหมุนกล้อง

## Map file
วางไฟล์ต้นฉบับ `gorge.glb` ในโฟลเดอร์ `assets/` โดยต้องได้ path:

`assets/gorge.glb`

หน้าเกมโหลดโมเดลด้วย GLTFLoader และสร้างระบบชนพื้น/สิ่งกีดขวางด้วย Three.js Octree

## Run locally
ใช้ Live Server หรือเว็บเซิร์ฟเวอร์แบบ static เปิด `index.html` (ห้ามเปิดเป็น `file://` โดยตรง เพราะ browser จะบล็อกการโหลดโมดูลและ GLB)

## GitHub Pages
มี workflow ที่ `.github/workflows/pages.yml` สำหรับ deploy static site อัตโนมัติเมื่อ push เข้า `main`.
