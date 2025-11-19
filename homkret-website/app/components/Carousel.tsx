'use client';

import { useState, useEffect } from 'react';

const slides = [
  {
    id: 1,
    title: 'ข่าวประชาสัมพันธ์ องค์การบริหารส่วนตำบลหอมเกร็ด',
    description: 'ประกาศรับสมัครงาน พนักงานจ้างเหมาบริการ ประจำปีงบประมาณ 2568',
    image: 'bg-gradient-to-r from-blue-600 to-blue-800'
  },
  {
    id: 2,
    title: 'โครงการพัฒนาคุณภาพชีวิตผู้สูงอายุ',
    description: 'กิจกรรมส่งเสริมสุขภาพและการออกกำลังกายสำหรับผู้สูงอายุในชุมชน',
    image: 'bg-gradient-to-r from-green-600 to-green-800'
  },
  {
    id: 3,
    title: 'การประชุมสภาองค์การบริหารส่วนตำบล',
    description: 'สมัยสามัญ สมัยที่ 4 ประจำปี 2567 วันที่ 15 พฤศจิกายน 2567',
    image: 'bg-gradient-to-r from-purple-600 to-purple-800'
  }
];

export default function Carousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className={`w-full h-full ${slide.image} flex items-center justify-center`}>
            <div className="container mx-auto px-4 text-white text-center">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">{slide.title}</h2>
              <p className="text-lg md:text-xl max-w-3xl mx-auto">{slide.description}</p>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide 
                ? 'bg-[#d4af37] w-8' 
                : 'bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={() => goToSlide((currentSlide - 1 + slides.length) % slides.length)}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white p-3 rounded-full transition"
        aria-label="Previous slide"
      >
        ‹
      </button>
      <button
        onClick={() => goToSlide((currentSlide + 1) % slides.length)}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white p-3 rounded-full transition"
        aria-label="Next slide"
      >
        ›
      </button>
    </div>
  );
}
