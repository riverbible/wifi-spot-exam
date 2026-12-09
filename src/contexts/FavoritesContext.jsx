import React, { createContext, useContext } from 'react'
import useFavorites from '../hooks/useFavorite'

const FavoritesContext = createContext(null)

// App.jsx의 import { FavoritesProvider } 와 이름을 똑같이 맞춥니다 (s 추가)
export const FavoritesProvider = ({ children }) => {
  const value = useFavorites()

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  )
}

export const useFavoritesContext = () => {
  const ctx = useContext(FavoritesContext)
  if (!ctx) {
    throw new Error('useFavoritesContext must be used within FavoritesProvider')
  }

  return ctx
}