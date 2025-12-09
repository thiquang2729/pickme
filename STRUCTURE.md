# 📂 Cấu Trúc Dự Án PickMe

## ✅ Đã Hoàn Thành

### 📁 Thư Mục Chính

```
src/
├── app/                    ✅ App Router với Route Groups
│   ├── (auth)/            ✅ Route group cho xác thực
│   ├── (admin)/           ✅ Route group cho nhiếp ảnh gia
│   ├── (client)/          ✅ Route group cho khách hàng
│   ├── api/               ✅ API routes
│   ├── layout.tsx         ✅ Root layout (đã có sẵn)
│   └── page.tsx           ✅ Landing page (đã có sẵn)
│
├── components/             ✅ React Components
│   ├── ui/                ✅ Reusable UI components
│   ├── layout/            ✅ Layout components
│   └── features/          ✅ Feature-based components
│       ├── album/         ✅
│       ├── gallery/       ✅
│       ├── upload/        ✅
│       └── selection/     ✅
│
├── lib/                    ✅ Core configurations
│   ├── firebase/          ✅
│   │   └── config.ts      ✅ Firebase client config
│   ├── utils.ts           ✅ Utility functions (cn, formatDate, formatPrice)
│   └── constants.ts       ✅ App constants (limits, pricing, status)
│
├── services/               ✅ API/Firestore services
│   ├── auth-service.ts    ✅ Authentication service
│   ├── album-service.ts   ✅ Album CRUD operations
│   └── photo-service.ts   ✅ Photo upload/management
│
├── hooks/                  ✅ Custom React Hooks
│   ├── useAuth.ts         ✅ Authentication hook
│   ├── useAlbum.ts        ✅ Album management hook
│   └── useSelection.ts    ✅ Photo selection hook
│
├── types/                  ✅ TypeScript Definitions
│   └── index.ts           ✅ Interfaces (User, Album, Photo, Selection)
│
└── styles/                 ✅ Global styles
    └── globals.css        ✅ Tailwind + CSS variables
```

### 📦 Dependencies Đã Cài Đặt

- ✅ `firebase` - Firebase SDK (Auth, Firestore, Storage)
- ✅ `clsx` - Class name utility
- ✅ `tailwind-merge` - Tailwind CSS merger

### 📄 Files Đã Tạo

#### Configuration Files
- ✅ `.env.example` - Template cho biến môi trường Firebase

#### Library Files
- ✅ `src/lib/utils.ts` - Utility functions
- ✅ `src/lib/constants.ts` - App constants
- ✅ `src/lib/firebase/config.ts` - Firebase configuration

#### TypeScript Types
- ✅ `src/types/index.ts` - Core interfaces

#### Services
- ✅ `src/services/auth-service.ts`
- ✅ `src/services/album-service.ts`
- ✅ `src/services/photo-service.ts`

#### Hooks
- ✅ `src/hooks/useAuth.ts`
- ✅ `src/hooks/useAlbum.ts`
- ✅ `src/hooks/useSelection.ts`

#### Styles
- ✅ `src/styles/globals.css`

#### Documentation
- ✅ `README.md` - Comprehensive documentation

## 🎯 Next Steps

### 1. Cấu Hình Firebase
```bash
# Copy file .env.example thành .env.local
cp .env.example .env.local

# Điền Firebase credentials vào .env.local
```

### 2. Tạo UI Components
Trong `src/components/ui/`:
- [ ] Button.tsx
- [ ] Input.tsx
- [ ] Modal.tsx
- [ ] Card.tsx
- [ ] Loading.tsx

### 3. Tạo Layout Components
Trong `src/components/layout/`:
- [ ] Header.tsx
- [ ] Sidebar.tsx
- [ ] Footer.tsx

### 4. Tạo Feature Components
- [ ] `album/` - AlbumGrid, CreateAlbumModal, AlbumCard
- [ ] `gallery/` - MasonryGrid, PhotoCard, Lightbox
- [ ] `upload/` - ImageUploader, DropZone, UploadProgress
- [ ] `selection/` - SelectionBar, CommentBox

### 5. Tạo Pages
- [ ] `app/(auth)/login/page.tsx` - Trang đăng nhập
- [ ] `app/(admin)/dashboard/page.tsx` - Dashboard nhiếp ảnh gia
- [ ] `app/(client)/select/[albumId]/page.tsx` - Giao diện chọn ảnh

### 6. Implement API Routes (nếu cần)
- [ ] `app/api/upload/route.ts` - Upload endpoint
- [ ] `app/api/albums/route.ts` - Album API

## 🛠️ Commands Hữu Ích

```bash
# Chạy development server
npm run dev

# Build production
npm run build

# Lint code
npm run lint

# Format code (nếu có prettier)
npm run format
```

## 📊 Tiến Độ

- [x] Setup cấu trúc thư mục
- [x] Cài đặt dependencies cơ bản
- [x] Tạo services và hooks
- [x] Tạo TypeScript types
- [ ] Tạo UI components
- [ ] Tạo pages
- [ ] Test Firebase integration
- [ ] Implement authentication flow
- [ ] Implement upload functionality
- [ ] Deploy production

## 🎨 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Firebase (Auth, Firestore, Storage)
- **State Management**: React Hooks
- **Form Handling**: React Hook Form (sẽ cài thêm)
- **UI Components**: Headless UI / Radix UI (sẽ cài thêm)
