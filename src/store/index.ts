import { configureStore } from '@reduxjs/toolkit';
import userReducer from './userSlice';
import favoriteReducer from './favoritesSlice'

/**
 * Глобальный Redux-стор.
 * RootState и AppDispatch выводятся из самого стора,
 * чтобы типы всегда соответствовали реальной структуре.
 */
export const store = configureStore({
    reducer: {
    user: userReducer,
    favorites: favoriteReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;