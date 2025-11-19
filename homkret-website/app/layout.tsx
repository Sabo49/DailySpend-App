import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "องค์การบริหารส่วนตำบลหอมเกร็ด | HOMKRET SUBDISTRICT ADMINISTRATIVE ORGANIZATION",
  description: "เว็บไซต์องค์การบริหารส่วนตำบลหอมเกร็ด ให้บริการข้อมูลข่าวสาร ประกาศ และบริการประชาชน",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
