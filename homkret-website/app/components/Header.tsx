'use client';

import { useState } from 'react';

export default function Header() {
  const [fontSize, setFontSize] = useState(16);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const increaseFontSize = () => setFontSize(prev => Math.min(prev + 2, 22));
  const decreaseFontSize = () => setFontSize(prev => Math.max(prev - 2, 14));
  const resetFontSize = () => setFontSize(16);

  return (
    <header className="w-full" style={{ fontSize: `${fontSize}px` }}>
      {/* Top Bar */}
      <div className="bg-[#003d82] text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex gap-4">
            <button onClick={decreaseFontSize} className="hover:text-[#d4af37] transition">ก-</button>
            <button onClick={resetFontSize} className="hover:text-[#d4af37] transition">ก</button>
            <button onClick={increaseFontSize} className="hover:text-[#d4af37] transition">ก+</button>
          </div>
          <div className="flex gap-4 items-center">
            <span className="hover:text-[#d4af37] cursor-pointer transition">TH</span>
            <span className="hover:text-[#d4af37] cursor-pointer transition">EN</span>
            <button className="bg-[#d4af37] text-[#003d82] px-4 py-1 rounded hover:bg-[#f0d060] transition font-semibold">
              เข้าสู่ระบบ
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo and Title */}
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-[#003d82] rounded-full flex items-center justify-center">
                <div className="text-[#d4af37] text-3xl font-bold">อบต</div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-[#003d82]">องค์การบริหารส่วนตำบลหอมเกร็ด</h1>
                <p className="text-sm text-gray-600">HOMKRET SUBDISTRICT ADMINISTRATIVE ORGANIZATION</p>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-[#003d82] text-2xl font-bold"
            >
              ☰
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className={`bg-[#002855] ${isMenuOpen ? 'block' : 'hidden'} lg:block`}>
          <div className="container mx-auto px-4">
            <ul className="flex flex-col lg:flex-row lg:items-center text-white">
              <li className="border-b lg:border-b-0 lg:border-r border-[#003d82]">
                <a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">หน้าแรก</a>
              </li>
              <li className="border-b lg:border-b-0 lg:border-r border-[#003d82] relative group">
                <a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">
                  อบต.หอมเกร็ด
                </a>
                <ul className="hidden group-hover:block lg:absolute lg:bg-[#002855] lg:shadow-lg lg:min-w-[250px] z-10">
                  <li><a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">ข้อมูลพื้นฐาน</a></li>
                  <li><a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">ประวัติความเป็นมา</a></li>
                  <li><a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">ข้อมูลชุมชน</a></li>
                  <li><a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">สถานที่สำคัญ</a></li>
                </ul>
              </li>
              <li className="border-b lg:border-b-0 lg:border-r border-[#003d82] relative group">
                <a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">
                  บุคลากร
                </a>
                <ul className="hidden group-hover:block lg:absolute lg:bg-[#002855] lg:shadow-lg lg:min-w-[250px] z-10">
                  <li><a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">โครงสร้างองค์กร</a></li>
                  <li><a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">คณะผู้บริหาร</a></li>
                  <li><a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">สมาชิกสภา</a></li>
                  <li><a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">พนักงานส่วนตำบล</a></li>
                </ul>
              </li>
              <li className="border-b lg:border-b-0 lg:border-r border-[#003d82] relative group">
                <a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">
                  ผลการดำเนินงาน
                </a>
                <ul className="hidden group-hover:block lg:absolute lg:bg-[#002855] lg:shadow-lg lg:min-w-[250px] z-10">
                  <li><a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">รายงานผลการดำเนินงาน</a></li>
                  <li><a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">รายงานการเงิน</a></li>
                  <li><a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">รายงานสถิติ</a></li>
                </ul>
              </li>
              <li className="border-b lg:border-b-0 lg:border-r border-[#003d82] relative group">
                <a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">
                  แผน/งบประมาณ
                </a>
                <ul className="hidden group-hover:block lg:absolute lg:bg-[#002855] lg:shadow-lg lg:min-w-[250px] z-10">
                  <li><a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">แผนพัฒนาท้องถิ่น</a></li>
                  <li><a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">แผนยุทธศาสตร์</a></li>
                  <li><a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">เทศบัญญัติงบประมาณ</a></li>
                </ul>
              </li>
              <li className="border-b lg:border-b-0 lg:border-r border-[#003d82] relative group">
                <a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">
                  กฎหมายและระเบียบ
                </a>
                <ul className="hidden group-hover:block lg:absolute lg:bg-[#002855] lg:shadow-lg lg:min-w-[250px] z-10">
                  <li><a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">เทศบัญญัติ</a></li>
                  <li><a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">พระราชบัญญัติ</a></li>
                  <li><a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">ระเบียบกระทรวง</a></li>
                </ul>
              </li>
              <li className="relative group">
                <a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">
                  บริการประชาชน
                </a>
                <ul className="hidden group-hover:block lg:absolute lg:bg-[#002855] lg:shadow-lg lg:min-w-[250px] z-10">
                  <li><a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">ยื่นคำร้อง</a></li>
                  <li><a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">ดาวน์โหลดแบบฟอร์ม</a></li>
                  <li><a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">E-Service</a></li>
                  <li><a href="#" className="block px-6 py-3 hover:bg-[#003d82] transition">คำถามที่พบบ่อย</a></li>
                </ul>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}
