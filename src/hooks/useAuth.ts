'use client'

import { useState } from 'react'
import { sendPasswordResetEmail } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { useAuth as useAuthContext } from '@/context/AuthContext'

export function useAuth() {
  const authContext = useAuthContext()
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleSignIn = async (email: string, password: string) => {
    setError(null)
    setIsLoading(true)
    try {
      await authContext.signIn(email, password)
    } catch (err: any) {
      setError(getAuthErrorMessage(err.code))
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignUp = async (email: string, password: string, displayName: string) => {
    setError(null)
    setIsLoading(true)
    try {
      await authContext.signUp(email, password, displayName)
    } catch (err: any) {
      setError(getAuthErrorMessage(err.code))
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignOut = async () => {
    setError(null)
    setIsLoading(true)
    try {
      await authContext.signOut()
    } catch (err: any) {
      setError('Failed to sign out')
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const handlePasswordReset = async (email: string) => {
    setError(null)
    setIsLoading(true)
    try {
      // Use Firebase's built-in password reset with Brevo
      await sendPasswordResetEmail(auth, email)
    } catch (err: any) {
      setError(getAuthErrorMessage(err.code))
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  return {
    ...authContext,
    error,
    isLoading,
    handleSignIn,
    handleSignUp,
    handleSignOut,
    handlePasswordReset,
    clearError: () => setError(null),
  }
}

function getAuthErrorMessage(code: string): string {
  switch (code) {
    case 'auth/email-already-in-use':
      return 'This email is already registered'
    case 'auth/invalid-email':
      return 'Invalid email address'
    case 'auth/operation-not-allowed':
      return 'Email/password sign in is not enabled'
    case 'auth/weak-password':
      return 'Password should be at least 6 characters'
    case 'auth/user-disabled':
      return 'This account has been disabled'
    case 'auth/user-not-found':
      return 'No account found with this email'
    case 'auth/wrong-password':
      return 'Incorrect password'
    case 'auth/invalid-credential':
      return 'Invalid email or password'
    case 'auth/too-many-requests':
      return 'Too many attempts. Please try again later'
    default:
      return 'An error occurred. Please try again'
  }
}

export default useAuth
