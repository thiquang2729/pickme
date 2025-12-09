/**
 * TypeScript Interfaces & Types
 */

export interface User {
  id: string
  email: string
  name: string
  role: 'photographer' | 'client'
  avatar?: string
  createdAt: Date
  updatedAt: Date
}

export interface Album {
  id: string
  title: string
  description?: string
  coverPhoto?: string
  photographerId: string
  clientId?: string
  status: 'draft' | 'published' | 'archived'
  maxPhotosAllowed?: number
  createdAt: Date
  updatedAt: Date
}

export interface Photo {
  id: string
  albumId: string
  url: string
  thumbnailUrl?: string
  fileName: string
  fileSize: number
  width: number
  height: number
  isSelected?: boolean
  clientComment?: string
  uploadedAt: Date
}

export interface Selection {
  id: string
  photoId: string
  albumId: string
  clientId: string
  comment?: string
  selectedAt: Date
}
