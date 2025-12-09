/**
 * Photo Service - Quản lý ảnh
 */

import { 
  collection, 
  doc, 
  getDocs, 
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  Timestamp 
} from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage'
import { db, storage } from '@/lib/firebase/config'
import type { Photo } from '@/types'

const PHOTOS_COLLECTION = 'photos'

export const photoService = {
  /**
   * Lấy tất cả ảnh trong album
   */
  async getPhotosByAlbum(albumId: string): Promise<Photo[]> {
    const q = query(
      collection(db, PHOTOS_COLLECTION),
      where('albumId', '==', albumId)
    )
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Photo[]
  },

  /**
   * Upload ảnh lên Firebase Storage và lưu metadata vào Firestore
   */
  async uploadPhoto(
    albumId: string,
    file: File,
    metadata?: { width: number; height: number }
  ): Promise<string> {
    // Upload file to Storage
    const storageRef = ref(storage, `albums/${albumId}/${Date.now()}_${file.name}`)
    const snapshot = await uploadBytes(storageRef, file)
    const downloadURL = await getDownloadURL(snapshot.ref)

    // Save metadata to Firestore
    const photoData = {
      albumId,
      url: downloadURL,
      fileName: file.name,
      fileSize: file.size,
      width: metadata?.width || 0,
      height: metadata?.height || 0,
      uploadedAt: Timestamp.now(),
    }

    const docRef = await addDoc(collection(db, PHOTOS_COLLECTION), photoData)
    return docRef.id
  },

  /**
   * Xóa ảnh
   */
  async deletePhoto(photoId: string, photoUrl: string) {
    // Delete from Storage
    const storageRef = ref(storage, photoUrl)
    await deleteObject(storageRef)

    // Delete from Firestore
    const docRef = doc(db, PHOTOS_COLLECTION, photoId)
    await deleteDoc(docRef)
  },

  /**
   * Cập nhật trạng thái chọn ảnh
   */
  async updatePhotoSelection(photoId: string, isSelected: boolean, comment?: string) {
    const docRef = doc(db, PHOTOS_COLLECTION, photoId)
    await updateDoc(docRef, {
      isSelected,
      clientComment: comment,
    })
  },
}
