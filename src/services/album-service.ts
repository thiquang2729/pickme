/**
 * Album Service - Quản lý albums
 */

import { 
  collection, 
  doc, 
  getDocs, 
  getDoc,
  addDoc, 
  updateDoc, 
  deleteDoc,
  query,
  where,
  Timestamp 
} from 'firebase/firestore'
import { db } from '@/lib/firebase/config'
import type { Album } from '@/types'

const ALBUMS_COLLECTION = 'albums'

export const albumService = {
  /**
   * Lấy tất cả albums của nhiếp ảnh gia
   */
  async getAlbumsByPhotographer(photographerId: string): Promise<Album[]> {
    const q = query(
      collection(db, ALBUMS_COLLECTION),
      where('photographerId', '==', photographerId)
    )
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Album[]
  },

  /**
   * Lấy album theo ID
   */
  async getAlbumById(albumId: string): Promise<Album | null> {
    const docRef = doc(db, ALBUMS_COLLECTION, albumId)
    const docSnap = await getDoc(docRef)
    
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Album
    }
    return null
  },

  /**
   * Tạo album mới
   */
  async createAlbum(albumData: Omit<Album, 'id' | 'createdAt' | 'updatedAt'>) {
    const docRef = await addDoc(collection(db, ALBUMS_COLLECTION), {
      ...albumData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    })
    return docRef.id
  },

  /**
   * Cập nhật album
   */
  async updateAlbum(albumId: string, updates: Partial<Album>) {
    const docRef = doc(db, ALBUMS_COLLECTION, albumId)
    await updateDoc(docRef, {
      ...updates,
      updatedAt: Timestamp.now(),
    })
  },

  /**
   * Xóa album
   */
  async deleteAlbum(albumId: string) {
    const docRef = doc(db, ALBUMS_COLLECTION, albumId)
    await deleteDoc(docRef)
  },
}
