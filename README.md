# Calendly Landing Page Recreation (React + Vite + SCSS Modules + BEM)

Dự án tái tạo trang chủ nền tảng **Calendly** (`https://calendly.com/`) theo kiến trúc component hiện đại, sử dụng **React**, **Vite**, **SCSS Modules**, quy tắc đặt tên **BEM**, **Design Tokens** tập trung và **Responsive Mixins**.

## Cấu trúc thư mục

```text
src/
  assets/
    icons/
      BrandIcons.jsx
      IntegrationLogos.jsx
    images/
      calendly-preview-card.svg
  components/
    Header/        # Header sticky, mega dropdown (Product, Solutions, Resources), mobile drawer
    Hero/          # Gradient mesh hero, OAuth CTAs, product tabs & interactive calendar widget
    TimelineDeck/  # AI meeting management 4-step accordion (Book, Prep, Capture, Follow up)
    Scheduling/    # Sticky carousel 6 tính năng Scheduling + preview động
    Features/      # Notetaker & Payments auto-advancing accordions
    Testimonials/  # Customer stories carousel (5 case studies thực tế)
    Integrations/  # Lưới 17 công cụ tích hợp + Google & Microsoft suite cards
    CTA/           # Conversion panel & 4 product highlight cards
    Footer/        # Dark footer với 3 cụm điều hướng, Downloads, Social & Language selector
    BookingModal/  # Luồng đặt lịch tương tác (chọn loại lịch, ngày, giờ, múi giờ, xác nhận)
    AuthModal/     # Đăng nhập, Đăng ký, Talk to Sales, Pricing & Support chat
  data/
    calendlyData.js
  styles/
    _variables.scss
    _mixins.scss
    global.scss
  App.jsx
  main.jsx
```

## Chạy dự án

```bash
npm install
npm run dev
npm run build
```

## Quy trình GitHub & Pull Request (Phần 9)

Mỗi thành viên phụ trách component độc lập trên branch riêng theo quy ước `feat/<component-name>`:

| Thành viên | Branch | Phạm vi phụ trách |
| --- | --- | --- |
| Member 1 | `feat/design-system-header` | `styles/_variables.scss`, `styles/_mixins.scss`, `components/Header/` |
| Member 2 | `feat/hero-booking` | `components/Hero/`, `components/BookingModal/` |
| Member 3 | `feat/timeline-scheduling` | `components/TimelineDeck/`, `components/Scheduling/` |
| Member 4 | `feat/features-testimonials` | `components/Features/`, `components/Testimonials/` |
| Member 5 | `feat/integrations-cta-footer` | `components/Integrations/`, `components/CTA/`, `components/Footer/` |

Mỗi branch tạo Pull Request riêng vào `main`, mô tả rõ phạm vi thay đổi, kiểm tra BEM/SCSS Modules/Responsive trước khi review & merge.
