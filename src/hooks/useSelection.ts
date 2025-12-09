/**
 * useSelection Hook - Hook quản lý chọn ảnh
 */

'use client'

import { useState } from 'react'

export function useSelection() {
  const [selectedPhotos, setSelectedPhotos] = useState<Set<string>>(new Set())

  const togglePhoto = (photoId: string) => {
    setSelectedPhotos(prev => {
      const newSet = new Set(prev)
      if (newSet.has(photoId)) {
        newSet.delete(photoId)
      } else {
        newSet.add(photoId)
      }
      return newSet
    })
  }

  const selectPhoto = (photoId: string) => {
    setSelectedPhotos(prev => new Set(prev).add(photoId))
  }

  const deselectPhoto = (photoId: string) => {
    setSelectedPhotos(prev => {
      const newSet = new Set(prev)
      newSet.delete(photoId)
      return newSet
    })
  }

  const selectAll = (photoIds: string[]) => {
    setSelectedPhotos(new Set(photoIds))
  }

  const clearSelection = () => {
    setSelectedPhotos(new Set())
  }

  const isSelected = (photoId: string) => {
    return selectedPhotos.has(photoId)
  }

  return {
    selectedPhotos: Array.from(selectedPhotos),
    selectedCount: selectedPhotos.size,
    togglePhoto,
    selectPhoto,
    deselectPhoto,
    selectAll,
    clearSelection,
    isSelected,
  }
}
