import Header from './components/Header';
import Carousel from './components/Carousel';
import NewsCard from './components/NewsCard';
import Footer from './components/Footer';

export default function Home() {
  const newsItems = [
    {
      title: 'ประกาศรับสมัครพนักงานจ้างเหมาบริการ ประจำปีงบประมาณ 2568',
      date: '15 พ.ย. 2567',
      views: 1234,
      category: 'ประกาศ'
    },
    {
      title: 'โครงการพัฒนาคุณภาพชีวิตผู้สูงอายุ ประจำปี 2568',
      date: '14 พ.ย. 2567',
      views: 856,
      category: 'โครงการ'
    },
    {
      title: 'การประชุมสภาองค์การบริหารส่วนตำบล สมัยสามัญ สมัยที่ 4',
      date: '13 พ.ย. 2567',
      views: 2341,
      category: 'ข่าวสาร'
    },
    {
      title: 'ประกาศผลการจัดซื้อจัดจ้าง ประจำเดือนตุลาคม 2567',
      date: '12 พ.ย. 2567',
      views: 567,
      category: 'จัดซื้อจัดจ้าง'
    },
    {
      title: 'กิจกรรมวันลอยกระทง ประจำปี 2567',
      date: '11 พ.ย. 2567',
      views: 3421,
      category: 'กิจกรรม'
    },
    {
      title: 'รายงานผลการดำเนินงาน ไตรมาสที่ 4 ประจำปีงบประมาณ 2567',
      date: '10 พ.ย. 2567',
      views: 789,
      category: 'รายงาน'
    }
  ];

  const services = [
    { title: 'ยื่นคำร้องออนไลน์', icon: '📝' },
    { title: 'ดาวน์โหลดแบบฟอร์ม', icon: '📄' },
    { title: 'ชำระภาษี', icon: '💰' },
    { title: 'ร้องเรียน/ร้องทุกข์', icon: '📢' },
    { title: 'ตรวจสอบสถานะ', icon: '🔍' },
    { title: 'E-Service', icon: '💻' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <Carousel />

      {/* Quick Services */}
      <section className="bg-white py-8 shadow-sm">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-[#003d82] mb-6 text-center">บริการด่วน</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-[#e8f4f8] to-white p-6 rounded-lg text-center hover:shadow-lg transition-all cursor-pointer border-2 border-transparent hover:border-[#d4af37]"
              >
                <div className="text-4xl mb-3">{service.icon}</div>
                <p className="text-sm font-semibold text-[#003d82]">{service.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News and Announcements */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-[#003d82]">ข่าวสารและประกาศ</h2>
          <a href="#" className="text-[#003d82] hover:text-[#d4af37] font-semibold transition">
            ดูทั้งหมด →
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsItems.map((item, index) => (
            <NewsCard key={index} {...item} />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="bg-[#e8f4f8] py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#003d82] mb-6">เกี่ยวกับองค์การบริหารส่วนตำบลหอมเกร็ด</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                องค์การบริหารส่วนตำบลหอมเกร็ด เป็นหน่วยงานปกครองส่วนท้องถิ่นรูปแบบหนึ่ง 
                มีภารกิจในการพัฒนาท้องถิ่นให้มีความเจริญก้าวหน้า ทั้งด้านเศรษฐกิจ สังคม 
                และการบริการสาธารณะ เพื่อยกระดับคุณภาพชีวิตของประชาชนในพื้นที่
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                ด้วยการบริหารงานที่มีประสิทธิภาพ โปร่งใส ตรวจสอบได้ และมีส่วนร่วมจากทุกภาคส่วน 
                เพื่อสร้างความเชื่อมั่นและความพึงพอใจให้แก่ประชาชน
              </p>
              <a href="#" className="inline-block bg-[#003d82] text-white px-8 py-3 rounded-lg hover:bg-[#d4af37] transition font-semibold">
                อ่านเพิ่มเติม
              </a>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="text-4xl font-bold text-[#003d82] mb-2">12</div>
                <p className="text-gray-600">หมู่บ้าน</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="text-4xl font-bold text-[#003d82] mb-2">8,542</div>
                <p className="text-gray-600">ประชากร</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="text-4xl font-bold text-[#003d82] mb-2">3,215</div>
                <p className="text-gray-600">ครัวเรือน</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="text-4xl font-bold text-[#003d82] mb-2">45.2</div>
                <p className="text-gray-600">ตร.กม.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Highlights */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-[#003d82] mb-8 text-center">ผลการดำเนินงานที่สำคัญ</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white p-8 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold mb-4">โครงการพัฒนาโครงสร้างพื้นฐาน</h3>
            <p className="text-3xl font-bold mb-2">24</p>
            <p className="text-sm opacity-90">โครงการที่ดำเนินการแล้วเสร็จ</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-700 text-white p-8 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold mb-4">งบประมาณที่ใช้ไป</h3>
            <p className="text-3xl font-bold mb-2">85%</p>
            <p className="text-sm opacity-90">ของงบประมาณทั้งหมด</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-700 text-white p-8 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold mb-4">ความพึงพอใจของประชาชน</h3>
            <p className="text-3xl font-bold mb-2">4.5/5</p>
            <p className="text-sm opacity-90">จากการสำรวจล่าสุด</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-[#003d82] text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">ติดต่อเรา</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            หากท่านมีข้อสงสัย ข้อเสนอแนะ หรือต้องการสอบถามข้อมูลเพิ่มเติม 
            สามารถติดต่อเราได้ผ่านช่องทางต่างๆ
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a href="#" className="bg-[#d4af37] text-[#003d82] px-8 py-3 rounded-lg hover:bg-[#f0d060] transition font-semibold">
              ส่งข้อความถึงเรา
            </a>
            <a href="#" className="bg-white text-[#003d82] px-8 py-3 rounded-lg hover:bg-gray-100 transition font-semibold">
              ดูแผนที่
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
