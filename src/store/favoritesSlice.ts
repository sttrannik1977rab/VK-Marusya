import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

/**
 * Состояние избранного: массив строковых ID фильмов.
 * ID хранятся строками, потому что так их отдаёт API (favorites в профиле).
 */
interface IFavoritesState {
    ids: string[];
}

const initialState: IFavoritesState = {
    ids: [],
};

const favoritesSlice = createSlice({
    name: 'favorites',
    initialState,

    reducers: {
        // Установить весь список избранного (например, после логина или загрузки профиля).
        setFavorites: (state, action: PayloadAction<string[]>) => {
            state.ids = action.payload;
        },
        // Добавить один ID. Дубликаты игнорируются.
        addFavorite: (state, action: PayloadAction<string>) => {
            if (!state.ids.includes(action.payload)) {
                state.ids.push(action.payload);
            }
        },
        // Удалить один ID.
        removeFavorite: (state, action: PayloadAction<string>) => {
            state.ids = state.ids.filter((id) => id !== action.payload)
        },
        // Очистить избранное (при выходе из аккаунта).
        clearFavorites: (state) => {
            state.ids = [];
        },
    },
});

export const { setFavorites, addFavorite, removeFavorite, clearFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;