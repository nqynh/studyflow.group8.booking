import React from "react";
import "./globals.css";

export const metadata = {
  title: "StudySpace - Đặt Phòng Học Năng Suất",
  description: "Nền tảng đặt không gian học tập hiện đại",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body style={{ fontFamily: "sans-serif", margin: 0, padding: 0 }}>
        {/* Fixed Navbar */}
        <nav style={{
          position: "fixed", top: 0, left: 0, right: 0, height: "64px",
          backgroundColor: "rgba(255, 255, 255, 0.8)", backdropFilter: "blur(8px)",
          borderBottom: "1px solid #E2E8F0", display: "flex", alignItems: "center",
          justifyContent: "between", padding: "0 24px", zIndex: 50
        }}>
          <div style={{ display: "flex", width: "100%", justifyContent: "space-between", alignItems: "center" }}>
            <a href="/" style={{ fontSize: "24px", fontWeight: "bold", color: "#2563EB", textDecoration: "none" }}>
              StudySpace.
            </a>
            <div style={{ display: "flex", gap: "24px", fontWeight: 500, color: "#64748B" }}>
              <a href="/" style={{ textDecoration: "none", color: "inherit" }}>Khám phá</a>
              <a href="#" style={{ textDecoration: "none", color: "inherit" }}>Yêu thích</a>
              <a href="#" style={{ textDecoration: "none", color: "inherit" }}>Trở thành Host</a>
            </div>
            <button style={{ backgroundColor: "#2563EB", color: "white", border: "none", padding: "8px 16px", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>
              Đăng nhập
            </button>
          </div>
        </nav>

        {/* Main Content Area */}
        <main style={{ paddingTop: "80px", minHeight: "100vh" }}>
          {children}
        </main>
      </body>
    </html>
  );
}