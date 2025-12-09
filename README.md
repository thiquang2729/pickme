# 📸 PickMe - Photo Selection App

Ứng dụng chọn ảnh dành cho nhiếp ảnh gia và khách hàng, được xây dựng bằng Next.js 15 với App Router và Firebase.

## 🏗️ Cấu Trúc Thư Mục

```
root/
├── public/                 # Assets tĩnh (images, fonts, favicon)
├── src/
│   ├── app/                # App Router (Pages & Layouts)
│   │   ├── (auth)/         # Route Group: Các trang xác thực (Login)
│   │   ├── (admin)/        # Route Group: Giao diện Nhiếp ảnh gia
│   │   ├── (client)/       # Route Group: Giao diện Khách chọn ảnh
│   │   ├── api/            # Route Handlers (Backend API)
│   │   ├── layout.tsx      # Root Layout
│   │   └── page.tsx        # Landing page
│   │
│   ├── components/         # React Components
│   │   ├── ui/             # Reusable UI (Button, Input, Modal)
│   │   ├── layout/         # Header, Sidebar, Footer
│   │   └── features/       # Components theo chức năng
│   │       ├── album/      # Album components
│   │       ├── gallery/    # Gallery components
│   │       ├── upload/     # Upload components
│   │       └── selection/  # Selection components
│   │
│   ├── lib/                # Cấu hình và tiện ích cốt lõi
│   │   ├── firebase/       # Config Firebase
│   │   │   └── config.ts   # Firebase client config
│   │   ├── utils.ts        # Hàm tiện ích
│   │   └── constants.ts    # Hằng số
│   │
│   ├── services/           # Logic gọi API / Firestore
│   │   ├── auth-service.ts
│   │   ├── album-service.ts
│   │   └── photo-service.ts
│   │
│   ├── hooks/              # Custom Hooks
│   │   ├── useAuth.ts
│   │   ├── useAlbum.ts
│   │   └── useSelection.ts
│   │
│   ├── types/              # TypeScript Definitions
│   │   └── index.ts
│   │
│   └── styles/             # Global CSS
│       └── globals.css
│
├── .env.example            # Template biến môi trường
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

## 🚀 Bắt Đầu

### 1. Cài đặt dependencies

Trước tiên, cài đặt các package cần thiết:

\`\`\`bash
npm install firebase clsx tailwind-merge
npm install -D @types/node
\`\`\`

### 2. Cấu hình Firebase

Tạo file `.env.local` và thêm Firebase credentials:

\`\`\`bash
cp .env.example .env.local
\`\`\`

Sau đó điền thông tin Firebase của bạn vào file `.env.local`.

### 3. Chạy development server

\`\`\`bash
npm run dev
\`\`\`

Mở trình duyệt và truy cập [http://localhost:3000](http://localhost:3000)

## 📦 Packages Đã Cài Đặt

- **firebase**: SDK Firebase cho authentication, firestore, storage
- **clsx**: Tiện ích kết hợp class names
- **tailwind-merge**: Merge Tailwind CSS classes

## 🎯 Các Tính Năng Chính

### Core Services

- **auth-service.ts**: Xử lý đăng nhập, đăng ký, đăng xuất
- **album-service.ts**: CRUD operations cho albums
- **photo-service.ts**: Upload, delete, update ảnh

### Custom Hooks

- **useAuth**: Quản lý authentication state
- **useAlbum**: Quản lý albums (CRUD)
- **useSelection**: Logic chọn ảnh

### TypeScript Types

Tất cả các interfaces đã được định nghĩa trong `src/types/index.ts`:
- User
- Album
- Photo
- Selection

## 📝 Next Steps

1. **Tạo UI Components** trong `src/components/ui/`
2. **Tạo Layout Components** (Header, Sidebar) trong `src/components/layout/`
3. **Tạo các trang**:
   - Login: `src/app/(auth)/login/page.tsx`
   - Dashboard Nhiếp ảnh gia: `src/app/(admin)/dashboard/page.tsx`
   - Giao diện chọn ảnh: `src/app/(client)/select/page.tsx`
4. **Cấu hình Firebase** và test authentication
5. **Implement upload functionality**

## 🔒 Bảo Mật

- File `.env.local` đã được gitignore
- Không commit Firebase credentials vào repository
- Sử dụng Firebase Security Rules để bảo vệ dữ liệu

## 📚 Tài Liệu Tham Khảo

- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
