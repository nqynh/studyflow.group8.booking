import React from "react";

const DEMO_SPACES = [
  {
    id: "1",
    title: "Phòng Học Nhóm Tĩnh Lặng - The Lab",
    address: "Quận 1, TP. Hồ Chí Minh",
    price: "45.000",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c",
    rating: "4.9"
  },
  {
    id: "2",
    title: "Không Gian Sáng Tạo Coworking Nest",
    address: "Cầu Giấy, Hà Nội",
    price: "35.000",
    image: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3",
    rating: "4.8"
  }
];

export default function LandingPage() {
  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 20px" }}>
      {/* Hero Section */}
      <div style={{ textAlign: "center", padding: "60px 0" }}>
        <h1 style={{ fontSize: "48px", fontWeight: "800", color: "#0F172A", marginBottom: "16px" }}>
          Tìm không gian <span style={{ color: "#2563EB" }}>Bứt Phá Năng Suất</span>
        </h1>
        <p style={{ color: "#64748B", fontSize: "18px", maxWidth: "600px", margin: "0 auto 40px auto" }}>
          Đặt phòng học riêng tư, phòng làm việc nhóm, thư viện hiện đại tích hợp đầy đủ tiện nghi chỉ trong 1 phút.
        </p>

        {/* Simple Search Bar */}
        <div style={{ background: "white", padding: "12px", borderRadius: "50px", boxShadow: "0 10px 25px rgba(0,0,0,0.05)", border: "1px solid #E2E8F0", display: "inline-flex", gap: "16px", alignItems: "center" }}>
          <input type="text" placeholder="Bạn muốn học ở đâu?" style={{ border: "none", outline: "none", padding: "0 16px", width: "250px", fontSize: "14px" }} />
          <button style={{ backgroundColor: "#2563EB", color: "white", border: "none", padding: "10px 24px", borderRadius: "25px", fontWeight: "bold", cursor: "pointer" }}>
            Tìm kiếm
          </button>
        </div>
      </div>

      {/* Grid List Spaces */}
      <div style={{ marginTop: "40px" }}>
        <h2 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "24px" }}>Không gian học tập nổi bật</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "24px" }}>
          {DEMO_SPACES.map((space) => (
            <a href={`/spaces/${space.id}`} key={space.id} style={{ textDecoration: "none", color: "inherit" }}>
              <div style={{ background: "white", borderRadius: "16px", border: "1px solid #F1F5F9", overflow: "hidden", boxShadow: "0 4px 6px rgba(0,0,0,0.02)", cursor: "pointer" }}>
                <img src={space.image} alt={space.title} style={{ width: "100%", height: "200px", objectFit: "cover" }} />
                <div style={{ padding: "16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h3 style={{ fontSize: "18px", fontWeight: "700", margin: "0", color: "#0F172A" }}>{space.title}</h3>
                    <span style={{ fontSize: "14px", fontWeight: "bold" }}>⭐ {space.rating}</span>
                  </div>
                  <p style={{ color: "#64748B", fontSize: "14px", margin: "8px 0" }}>📍 {space.address}</p>
                  <div style={{ borderTop: "1px solid #F1F5F9", marginTop: "12px", paddingTop: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "12px", color: "#64748B" }}>Giá theo giờ</span>
                    <span style={{ fontWeight: "bold", color: "#2563EB" }}>{space.price}đ/giờ</span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}