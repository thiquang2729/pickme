/**
 * Auth Service - Xử lý xác thực người dùng
 */

import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User as FirebaseUser
} from 'firebase/auth'
import { auth } from '@/lib/firebase/config'
import type { User } from '@/types'

export const authService = {
  /**
   * Đăng nhập bằng email và password
   */
  async signIn(email: string, password: string) {
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    return userCredential.user
  },

  /**
   * Đăng ký tài khoản mới
   */
  async signUp(email: string, password: string) {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    return userCredential.user
  },

  /**
   * Đăng xuất
   */
  async signOut() {
    await firebaseSignOut(auth)
  },

  /**
   * Lắng nghe thay đổi auth state
   */
  onAuthStateChange(callback: (user: FirebaseUser | null) => void) {
    return onAuthStateChanged(auth, callback)
  },
}
