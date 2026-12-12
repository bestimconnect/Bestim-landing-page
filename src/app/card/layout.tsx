import { poppins, tajawal } from "@/lib/fonts";
import "../globals.css";

// The business card is its own page: no website menu or footer.
export const viewport = { themeColor: "#ebebe8" };

export default function CardLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${tajawal.variable} antialiased`}>
      <body className="site bg-[#ebebe8] font-sans">{children}</body>
    </html>
  );
}
