# DESIGN.md: portfolio Nguyễn Hoàng Cường

Tài liệu này mô tả hệ thống thiết kế của trang, để người (hoặc agent AI) sửa trang sau này giữ đúng giao diện.

## Cảm giác chung

Trang giấy trắng ngà, ấm và yên tĩnh. Các ô kính mờ nổi nhẹ trên một nền dải sóng hạt màu tím oải hương, đào và hồng phấn. Số đo là điểm nhấn, chữ mô tả ngắn và rõ.

## Màu

| Token | Giá trị | Dùng cho |
|---|---|---|
| `--bg` | `#F7F2EB` | Nền trang |
| `--tx` | `#2A1F19` | Chữ chính (nâu cà phê) |
| `--mu` | `#6B5A4E` | Chữ phụ |
| `--dim` | `#8F7D70` | Nhãn, chú thích |
| `--ac` | `#B4582F` | Màu nhấn đất nung: số đo chính, nút chính, ô đang chọn |
| `--warm` | `#CF9442` | Màu phụ hổ phách: cảnh báo nhẹ, thanh điểm yếu |
| Sóng nền | `#966CE4`, `#EC9262`, `#E08ABE` | Ba dải hạt, chỉ dùng ở nền |

Chữ luôn tối trên nền sáng. Không dùng chữ màu nhấn cho đoạn văn dài.

## Chữ

- Tiêu đề: Lora 600, 32–64 px, line-height 1.05.
- Nội dung: DM Sans 400, 15–17 px.
- Mã, tên file, số thứ tự: JetBrains Mono.
- Nhãn viết thường đầu câu, không viết hoa toàn bộ (trừ tiêu đề PROJECTS).

## Thành phần

- **Ô kính (`.tile`)**: nền trắng 48% độ mờ, viền trắng 1 px, bo 20 px, bóng mềm hai lớp, `backdrop-filter: blur(2.5px)`.
- **Nút chính (`.btn.p`)**: nền đất nung, chữ trắng ngà, bo 14 px, cao tối thiểu 46 px.
- **Nút phụ (`.btn.g`)**: nền trắng mờ, viền nâu nhạt.
- **Chip (`.chip`)**: bo tròn, chữ 13 px; trạng thái chọn dùng nền `--acbg` và chữ `--ac`.
- **Số đo (`.kp`, `.metrics`)**: số lớn đậm, nhãn nhỏ màu `--mu` bên dưới; số đầu tiên màu nhấn.
- **Sơ đồ**: hộp bo 11 px; hộp "hot" viền đất nung, hộp "warm" viền hổ phách, mũi tên cong màu `--dim`.

## Bố cục

- Nội dung rộng tối đa 1200 px, lề hai bên tối thiểu 20 px.
- Đầu trang là lưới 4 cột (hồ sơ 2×2, kinh nghiệm, radar, pipeline, số đo); dưới 1060 px còn 2 cột, dưới 640 px còn 1 cột.
- Mỗi dự án đi theo mạch: bài toán → cách làm → kết quả đo được → nút Xem code.

## Chuyển động

- Nền sóng hạt trôi chậm, hạt dạt ra quanh con trỏ rồi trôi về.
- Các khối hiện dần khi cuộn tới.
- Tất cả chuyển động tắt khi máy bật giảm chuyển động (`prefers-reduced-motion`).

## Nội dung

- Toàn bộ chữ, số đo, ảnh và liên kết nằm ở `data/content.js`; khung trang không chứa nội dung.
- Số liệu lấy từ kết quả đo thật của từng dự án. Dự án có NDA chỉ hiện sơ đồ cách tiếp cận và số đo đã được phép công bố.
