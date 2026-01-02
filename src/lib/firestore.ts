import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp,
  DocumentData,
  QueryConstraint,
} from 'firebase/firestore'
import { db } from './firebase'
import type { Watchlist, Company, CompanyData, User } from '@/types'

// Collection names
const COLLECTIONS = {
  USERS: 'users',
  WATCHLISTS: 'watchlists',
  COMPANIES: 'companies',
  COMPANY_DATA: 'companyData',
} as const

// User operations
export async function createUser(uid: string, email: string, displayName: string | null): Promise<void> {
  const userRef = doc(db, COLLECTIONS.USERS, uid)
  await setDoc(userRef, {
    email,
    displayName,
    createdAt: Timestamp.now(),
  })
}

export async function getUser(uid: string): Promise<User | null> {
  const userRef = doc(db, COLLECTIONS.USERS, uid)
  const userSnap = await getDoc(userRef)
  if (!userSnap.exists()) return null
  return { uid, ...userSnap.data() } as User
}

// Watchlist operations
export async function createWatchlist(
  userId: string,
  name: string,
  description: string
): Promise<string> {
  const watchlistRef = doc(collection(db, COLLECTIONS.WATCHLISTS))
  const now = Timestamp.now()
  await setDoc(watchlistRef, {
    userId,
    name,
    description,
    createdAt: now,
    updatedAt: now,
  })
  return watchlistRef.id
}

export async function getWatchlists(userId: string): Promise<Watchlist[]> {
  const q = query(
    collection(db, COLLECTIONS.WATCHLISTS),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc')
  )
  const snapshot = await getDocs(q)
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Watchlist[]
}

export async function getWatchlist(watchlistId: string): Promise<Watchlist | null> {
  const watchlistRef = doc(db, COLLECTIONS.WATCHLISTS, watchlistId)
  const watchlistSnap = await getDoc(watchlistRef)
  if (!watchlistSnap.exists()) return null
  return { id: watchlistSnap.id, ...watchlistSnap.data() } as Watchlist
}

export async function updateWatchlist(
  watchlistId: string,
  data: { name?: string; description?: string }
): Promise<void> {
  const watchlistRef = doc(db, COLLECTIONS.WATCHLISTS, watchlistId)
  await updateDoc(watchlistRef, {
    ...data,
    updatedAt: Timestamp.now(),
  })
}

export async function deleteWatchlist(watchlistId: string): Promise<void> {
  // Delete all companies in the watchlist first
  const companies = await getCompaniesInWatchlist(watchlistId)
  await Promise.all(companies.map((c) => deleteCompany(c.id)))

  // Delete the watchlist
  const watchlistRef = doc(db, COLLECTIONS.WATCHLISTS, watchlistId)
  await deleteDoc(watchlistRef)
}

// Company operations
export async function addCompanyToWatchlist(
  watchlistId: string,
  ticker: string,
  name: string
): Promise<string> {
  const companyRef = doc(collection(db, COLLECTIONS.COMPANIES))
  await setDoc(companyRef, {
    watchlistId,
    ticker: ticker.toUpperCase(),
    name,
    addedAt: Timestamp.now(),
  })
  return companyRef.id
}

export async function getCompaniesInWatchlist(watchlistId: string): Promise<Company[]> {
  const q = query(
    collection(db, COLLECTIONS.COMPANIES),
    where('watchlistId', '==', watchlistId),
    orderBy('addedAt', 'desc')
  )
  const snapshot = await getDocs(q)
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Company[]
}

export async function getCompany(companyId: string): Promise<Company | null> {
  const companyRef = doc(db, COLLECTIONS.COMPANIES, companyId)
  const companySnap = await getDoc(companyRef)
  if (!companySnap.exists()) return null
  return { id: companySnap.id, ...companySnap.data() } as Company
}

export async function deleteCompany(companyId: string): Promise<void> {
  const companyRef = doc(db, COLLECTIONS.COMPANIES, companyId)
  await deleteDoc(companyRef)
}

// Company data operations (cached financial data)
export async function getCompanyData(ticker: string): Promise<CompanyData | null> {
  const dataRef = doc(db, COLLECTIONS.COMPANY_DATA, ticker.toUpperCase())
  const dataSnap = await getDoc(dataRef)
  if (!dataSnap.exists()) return null
  return { ticker: dataSnap.id, ...dataSnap.data() } as CompanyData
}

export async function saveCompanyData(data: Omit<CompanyData, 'lastFetched'>): Promise<void> {
  const dataRef = doc(db, COLLECTIONS.COMPANY_DATA, data.ticker.toUpperCase())
  await setDoc(dataRef, {
    ...data,
    lastFetched: Timestamp.now(),
  })
}

export async function isCompanyDataStale(ticker: string, maxAgeMs: number = 24 * 60 * 60 * 1000): Promise<boolean> {
  const data = await getCompanyData(ticker)
  if (!data) return true

  const lastFetched = data.lastFetched.toMillis()
  const now = Date.now()
  return now - lastFetched > maxAgeMs
}
