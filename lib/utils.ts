import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

// Utility for merging Tailwind classes
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Format currency values
export function formatAmount(amount: number) {
  return `$${amount.toFixed(2)}`
}

// Format date (MM/DD/YYYY)
export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US")
}

// Add or update query params in URL
export function formUrlQuery(params: string, key: string, value: string) {
  const searchParams = new URLSearchParams(params)
  searchParams.set(key, value)
  return searchParams.toString()
}
