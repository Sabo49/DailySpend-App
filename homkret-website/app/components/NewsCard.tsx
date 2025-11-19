interface NewsCardProps {
  title: string;
  date: string;
  views: number;
  category?: string;
}

export default function NewsCard({ title, date, views, category }: NewsCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      <div className="h-48 bg-gradient-to-br from-[#e8f4f8] to-[#d4e8f0] flex items-center justify-center">
        <div className="text-[#003d82] text-6xl font-bold opacity-20">อบต</div>
      </div>
      <div className="p-5">
        {category && (
          <span className="inline-block bg-[#003d82] text-white text-xs px-3 py-1 rounded-full mb-3">
            {category}
          </span>
        )}
        <h3 className="text-lg font-semibold text-[#003d82] mb-3 line-clamp-2 hover:text-[#d4af37] transition-colors cursor-pointer">
          {title}
        </h3>
        <div className="flex justify-between items-center text-sm text-gray-600">
          <span className="flex items-center gap-1">
            <span>📅</span>
            {date}
          </span>
          <span className="flex items-center gap-1">
            <span>👁</span>
            ดู {views} ครั้ง
          </span>
        </div>
      </div>
    </div>
  );
}
