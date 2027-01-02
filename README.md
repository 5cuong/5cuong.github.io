# Khung portfolio

Trang tĩnh, không cần build: lưới ô kính mờ trên nền dải sóng hạt, mục dự án có bộ lọc, phòng thí nghiệm, hành trình, chứng chỉ và liên hệ.

## Chạy thử

Mở `index.html` bằng trình duyệt. Khi chưa có `data/content.js`, trang hiển thị nội dung mẫu từ `data/content.example.js`.

## Dùng nội dung của bạn

1. Chép `data/content.example.js` thành `data/content.js`.
2. Sửa chữ, số đo, liên kết trong `data/content.js`.
3. Đặt ảnh vào `img/` và CV vào `cv.pdf`.

Nội dung thật của portfolio (`data/content.js`, `img/`) đi cùng trang. `data/content.example.js` là bản mẫu để dùng lại khung. `cv.pdf` để ngoài git vì có số điện thoại.

## Cấu trúc

| File | Vai trò |
|---|---|
| `index.html` | Khung trang |
| `style.css` | Màu, chữ, ô kính mờ, responsive |
| `particles.js` | Nền dải sóng hạt |
| `app.js` | Đổ nội dung vào khung |
| `data/content.example.js` | Nội dung mẫu |
