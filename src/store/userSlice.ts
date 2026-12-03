import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "../types";

/**
 * Состояние пользователя.
 * - user — данные пользователя (null, если не авторизован).
 * - isAuthenticated — авторизован ли пользователь.
 * - isAuthChecked — завершена ли проверка сессии (нужно, чтобы не редиректить до её окончания).
 */
interface IUserState {
    user: User | null;
    isAuthenticated: boolean;
    isAuthChecked: boolean;
}

const initialState: IUserState = {
    user: null,
    isAuthenticated: false,
    isAuthChecked: false,
};

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        // Установить пользователя (после логина или загрузки профиля).
        // RTK использует Immer: код выглядит как мутация, но создаётся новая копия состояния.
        setUser: (state, action: PayloadAction<User>) => {
            state.user = action.payload;
            state.isAuthenticated = true;
            state.isAuthChecked = true;
        },
        // Разлогин. Payload не нужен.
        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.isAuthChecked = true;
        },
        // Отметить проверку сессии завершённой (например, если профиль не загружен).
        setAuthChecked: (state) => {
            state.isAuthChecked = true;
        },
    },
});

export const { setUser, logout, setAuthChecked } = userSlice.actions;
export default userSlice.reducer;