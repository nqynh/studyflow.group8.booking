"use client";
import React, { useState } from "react";

export default function SpaceDetailPage() {
  const [hours, setHours] = useState(2);
  const pricePerHour = 45000;

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 20px" }}>
      <h1 style={{ fontSize: "32px", fontWeight: "800", marginBottom: "8px" }}>Phòng Học Nhóm Tĩnh Lặng - The Lab</h1>
      <p style={{ color: "#64748B", marginBottom: "24px" }}>📍 Quận 1, TP. Hồ Chí Minh</p>

      {/* Image Gallery */}
      <div style={{ width: "100%", height: "400px", borderRadius: "16px", overflow: "hidden", marginBottom: "40px" }}>
        <img src="https://images.unsplash.com/photo-1497366216548-37526070297c" alt="Detail" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>

      {/* Two Column Content */}
      <div style={{ display: "flex", gap: "48px", flexWrap: "wrap" }}>
        {/* Left Column */}
        <div style={{ flex: "2", minWidth: "300px" }}>
          <h2 style={{ fontSize: "22px", fontWeight: "700", marginBottom: "16px" }}>Mô tả phòng học</h2>
          <p style={{ color: "#334155", lineHeight: "1.6", marginBottom: "32px" }}>
            Không gian được thiết kế chuyên biệt cho việc học tập cường độ cao và làm việc nhóm. 
            Trang bị hệ thống cách âm tiêu chuẩn, ánh sáng trung tính chống mỏi mắt và ghế ngồi công thái học hỗ trợ cột sống tốt.
          </p>
          <h2 style={{ fontSize: "22px", fontWeight: "700", marginBottom: "16px" }}>Tiện ích có sẵn</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div style={{ padding: "12px", background: "white", border: "1px solid #E2E8F0", borderRadius: "8px" }}>✓ Wifi tốc độ cao</div>
            <div style={{ padding: "12px", background: "white", border: "1px solid #E2E8F0", borderRadius: "8px" }}>✓ Điều hòa mát mẻ</div>
            <div style={{ padding: "12px", background: "white", border: "1px solid #E2E8F0", borderRadius: "8px" }}>✓ Bảng trắng & Bút dạ</div>
            <div style={{ padding: "12px", background: "white", border: "1px solid #E2E8F0", borderRadius: "8px" }}>✓ Ổ cắm điện riêng</div>
          </div>
        </div>

        {/* Right Column: Sticky Booking Card */}
        <div style={{ flex: "1", minWidth: "300px", background: "white", padding: "24px", borderRadius: "16px", border: "1px solid #E2E8F0", boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.05)", height: "fit-content" }}>
          <h3 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "20px", color: "#2563EB" }}>
            {pricePerHour.toLocaleString()}đ<span style={{ fontSize: "14px", color: "#64748B", fontWeight: "normal" }}>/giờ</span>
          </h3>

          <div style={{ marginBottom: "16px" }}>
            <label style={{ display: "block", fontSize: "12px", fontWeight: "bold", color: "#64748B", marginBottom: "6px" }}>CHỌN NGÀY</label>
            <input type="date" style={{ width: "100%", padding: "10px", border: "1px solid #E2E8F0", borderRadius: "8px", boxSizing: "border-box" }} />
          </div>

          <div style={{ marginBottom: "24px" }}>
            <label style={{ display: "block", fontSize: "12px", fontWeight: "bold", color: "#64748B", marginBottom: "6px" }}>SỐ GIỜ ĐẶT</label>
            <select value={hours} onChange={(e) => setHours(Number(e.target.value))} style={{ width: "100%", padding: "10px", border: "1px solid #E2E8F0", borderRadius: "8px" }}>
              <option value={1}>1 giờ</option>
              <option value={2}>2 giờ</option>
              <option value={3}>3 giờ</option>
              <option value={4}>4 giờ</option>
            </select>
          </div>

          <div style={{ borderTop: "1px solid #E2E8F0", paddingTop: "16px", marginBottom: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", color: "#64748B" }}>
              <span>Tổng thời gian</span>
              <span>{hours} giờ</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold", fontSize: "18px" }}>
              <span>Thành tiền</span>
              <span style={{ color: "#2563EB" }}>{(pricePerHour * hours).toLocaleString()}đ</span>
            </div>
          </div>

          <button onClick={() => alert("Đặt phòng thành công!")} style={{ width: "100%", backgroundColor: "#2563EB", color: "white", border: "none", padding: "14px", borderRadius: "8px", fontWeight: "bold", fontSize: "16px", cursor: "pointer" }}>
            Đặt chỗ ngay
          </button>
        </div>
      </div>
    </div>
  );
}