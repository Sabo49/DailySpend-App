export default function Footer() {
  return (
    <footer className="bg-[#002855] text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-[#d4af37]">เกี่ยวกับเรา</h3>
            <p className="text-sm leading-relaxed text-gray-300">
              องค์การบริหารส่วนตำบลหอมเกร็ด
              มุ่งมั่นพัฒนาท้องถิ่นให้เจริญก้าวหน้า
              และให้บริการประชาชนด้วยความโปร่งใส
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-[#d4af37]">ลิงก์ด่วน</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-[#d4af37] transition">ข้อมูลพื้นฐาน</a></li>
              <li><a href="#" className="hover:text-[#d4af37] transition">โครงสร้างองค์กร</a></li>
              <li><a href="#" className="hover:text-[#d4af37] transition">แผนพัฒนาท้องถิ่น</a></li>
              <li><a href="#" className="hover:text-[#d4af37] transition">ดาวน์โหลดแบบฟอร์ม</a></li>
              <li><a href="#" className="hover:text-[#d4af37] transition">ติดต่อเรา</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-[#d4af37]">ติดต่อเรา</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-[#d4af37]">📍</span>
                <span className="text-gray-300">123 หมู่ 5 ตำบลหอมเกร็ด<br />อำเภอเมือง จังหวัดสมุทรปราการ 10270</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#d4af37]">📞</span>
                <span className="text-gray-300">02-123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#d4af37]">📠</span>
                <span className="text-gray-300">02-123-4568</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#d4af37]">✉️</span>
                <span className="text-gray-300">info@homkret.go.th</span>
              </li>
            </ul>
          </div>

          {/* Social Media & Stats */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-[#d4af37]">ติดตามเรา</h3>
            <div className="flex gap-3 mb-6">
              <a href="#" className="w-10 h-10 bg-[#003d82] hover:bg-[#d4af37] rounded-full flex items-center justify-center transition">
                <span className="text-xl">f</span>
              </a>
              <a href="#" className="w-10 h-10 bg-[#003d82] hover:bg-[#d4af37] rounded-full flex items-center justify-center transition">
                <span className="text-xl">𝕏</span>
              </a>
              <a href="#" className="w-10 h-10 bg-[#003d82] hover:bg-[#d4af37] rounded-full flex items-center justify-center transition">
                <span className="text-xl">📱</span>
              </a>
              <a href="#" className="w-10 h-10 bg-[#003d82] hover:bg-[#d4af37] rounded-full flex items-center justify-center transition">
                <span className="text-xl">▶</span>
              </a>
            </div>
            <div className="bg-[#003d82] p-4 rounded-lg">
              <p className="text-xs text-gray-300 mb-2">ผู้เข้าชมเว็บไซต์</p>
              <p className="text-2xl font-bold text-[#d4af37]">1,234,567</p>
              <p className="text-xs text-gray-300 mt-1">ครั้ง</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#003d82]">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>© 2024 องค์การบริหารส่วนตำบลหอมเกร็ด. สงวนลิขสิทธิ์.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#d4af37] transition">นโยบายความเป็นส่วนตัว</a>
              <a href="#" className="hover:text-[#d4af37] transition">เงื่อนไขการใช้งาน</a>
              <a href="#" className="hover:text-[#d4af37] transition">แผนผังเว็บไซต์</a>
            </div>
          </div>
          <p className="text-center text-xs text-gray-500 mt-4">
            แนะนำใช้งานด้วย Google Chrome หรือ Firefox ความละเอียดหน้าจอ 1366x768 ถึง 1600x1200 พิกเซล
          </p>
        </div>
      </div>
    </footer>
  );
}
