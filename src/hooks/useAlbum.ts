/**
 * useAlbum Hook - Hook quản lý albums
 */

'use client'

import { useState, useEffect } from 'react'
import { albumService } from '@/services/album-service'
import type { Album } from '@/types'

export function useAlbum(photographerId?: string) {
  const [albums, setAlbums] = useState<Album[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    if (!photographerId) {
      setLoading(false)
      return
    }

    const fetchAlbums = async () => {
      try {
        setLoading(true)
        const data = await albumService.getAlbumsByPhotographer(photographerId)
        setAlbums(data)
      } catch (err) {
        setError(err as Error)
      } finally {
        setLoading(false)
      }
    }

    fetchAlbums()
  }, [photographerId])

  const createAlbum = async (albumData: Omit<Album, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const albumId = await albumService.createAlbum(albumData)
      return albumId
    } catch (err) {
      setError(err as Error)
      throw err
    }
  }

  const updateAlbum = async (albumId: string, updates: Partial<Album>) => {
    try {
      await albumService.updateAlbum(albumId, updates)
      // Refresh albums list
      if (photographerId) {
        const data = await albumService.getAlbumsByPhotographer(photographerId)
        setAlbums(data)
      }
    } catch (err) {
      setError(err as Error)
      throw err
    }
  }

  const deleteAlbum = async (albumId: string) => {
    try {
      await albumService.deleteAlbum(albumId)
      setAlbums(albums.filter(album => album.id !== albumId))
    } catch (err) {
      setError(err as Error)
      throw err
    }
  }

  return {
    albums,
    loading,
    error,
    createAlbum,
    updateAlbum,
    deleteAlbum,
  }
}
