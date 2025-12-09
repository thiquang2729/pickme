/**
 * Hằng số toàn ứng dụng
 */

// Giới hạn ảnh
export const PHOTO_LIMITS = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  MAX_PHOTOS_PER_ALBUM: 1000,
  ALLOWED_FORMATS: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'],
} as const

// Giá tiền mặc định (VND)
export const PRICING = {
  BASE_PRICE: 100000, // 100k VND
  PRICE_PER_PHOTO: 5000, // 5k VND mỗi ảnh
} as const

// Trạng thái album
export const ALBUM_STATUS = {
  DRAFT: 'draft',
  PUBLISHED: 'published',
  ARCHIVED: 'archived',
} as const

// Vai trò người dùng
export const USER_ROLES = {
  PHOTOGRAPHER: 'photographer',
  CLIENT: 'client',
} as const
