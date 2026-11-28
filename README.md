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
อัปโหลดไฟล์โมเดลต้นฉบับ `gorge.glb` ในโฟลเดอร์ `assets/` ให้ path เป็น:

`assets/gorge.glb`

วิธีอัปโหลด: เปิดโฟลเดอร์ `assets` ใน Repository → **Add file** → **Upload files** → เลือก `gorge.glb` → Commit changes ไปที่ `main`

หน้าเกมโหลดโมเดลด้วย GLTFLoader และสร้างระบบชนพื้น/สิ่งกีดขวางด้วย Three.js Octree

## GitHub Pages setup (ครั้งแรก)
1. เปิด **Settings → Pages** ของ Repository นี้
2. ในส่วน **Build and deployment** ตั้ง **Source** เป็น **GitHub Actions**
3. เปิดแท็บ **Actions** แล้วตรวจ workflow ชื่อ **Deploy Gorge Explorer to GitHub Pages**

GitHub ต้องเปิดใช้งาน Pages ให้ Repository ก่อนที่ workflow จะ deploy ได้ ดูขั้นตอนจาก [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Run locally
ใช้ Live Server หรือเว็บเซิร์ฟเวอร์แบบ static เปิด `index.html` (ห้ามเปิดเป็น `file://` โดยตรง เพราะ browser จะบล็อกการโหลดโมดูลและ GLB).
