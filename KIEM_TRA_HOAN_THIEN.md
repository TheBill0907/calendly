# KIỂM TRA VÀ BÀN GIAO DỰ ÁN CALENDLY

## Kết quả rà soát mã nguồn
- Dự án sử dụng React + Vite.
- Các khu vực chính được tách thành component riêng.
- Các component có SCSS Module riêng.
- Các component sử dụng class theo quy tắc BEM (ví dụ: `hero__title`, `header__nav-btn`).
- Có Design Tokens tại `src/styles/_variables.scss`.
- Có Responsive Mixins tại `src/styles/_mixins.scss`.
- Các đường dẫn import nội bộ trong `src` đã được đối chiếu; không phát hiện import trỏ đến file bị thiếu.
- Có các component tương tác như BookingModal và AuthModal.

## Lưu ý về kiểm thử build
Trong gói ZIP ban đầu, `node_modules` được đóng gói kèm theo môi trường Windows. Khi kiểm tra trên môi trường Linux, Vite/Rollup không chạy được do thiếu gói native tùy chọn tương ứng hệ điều hành. Đây là vấn đề của thư mục phụ thuộc đã đóng gói, không phải bằng chứng cho thấy mã nguồn ứng dụng bị lỗi.

Vì vậy, gói bàn giao này đã loại bỏ `node_modules` và `dist` để tránh mang theo thư viện cài đặt theo hệ điều hành khác. Cần cài dependencies trên máy sử dụng trước khi chạy.

## Cách chạy trên máy Windows
Mở Terminal tại thư mục dự án và chạy lần lượt:

```bash
npm install
npm run dev
```

Mở địa chỉ Local mà Vite hiển thị trong Terminal.

## Kiểm tra bản production
Sau khi cài dependencies thành công, chạy:

```bash
npm run build
npm run preview
```

Nếu `npm run build` hoàn tất và không có lỗi, thư mục `dist` sẽ được tạo.

## Checklist đối chiếu đề bài
- [x] Landing Page được chia thành các khu vực/component.
- [x] SCSS Modules theo từng component.
- [x] Quy tắc đặt tên BEM được sử dụng trong các component.
- [x] Design Tokens trong `_variables.scss`.
- [x] Responsive Mixins trong `_mixins.scss`.
- [x] Có quy tắc responsive cho desktop/tablet/mobile trong các SCSS.
- [ ] Chạy lại `npm install` và `npm run build` trên máy nộp bài.
- [ ] Kiểm tra trực quan trên trình duyệt ở desktop, tablet và mobile.
- [ ] Tạo branch và Pull Request riêng cho từng thành viên theo phân công thực tế.

**Lưu ý:** Checklist đánh dấu hoàn thành phần mã nguồn chỉ dựa trên nội dung dự án được cung cấp. Những bước cần chạy trên máy hoặc thao tác GitHub phải được thực hiện và xác nhận trực tiếp.
