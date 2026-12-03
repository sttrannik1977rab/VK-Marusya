/**
 * API для работы с авторизацией и профилем пользователя.
 * 
 * Все функции используют общий экземпляр axios (axiosInstance),
 * настроенный с withCredentials: true для работы с сессионными cookie.
 */

import axiosInstance from './axiosInstance';
import type { User } from '@/types';

/**
 * Авторизация пользователя.
 * @param email - электронная почта
 * @param password - пароль
 * 
 * @remarks
 * API ожидает данные в формате application/x-www-form-urlencoded,
 * поэтому используется URLSearchParams, а не JSON.
 */
export const loginUser = async (email: string, password: string): Promise<void> => {
    await axiosInstance.post(
        '/auth/login',
        new URLSearchParams({ email, password }),
        {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
        }
    );
};

/**
 * Регистрация нового пользователя.
 * @param data - объект с полями email, password, name, surname
 * 
 * @remarks
 * API ожидает данные в формате application/x-www-form-urlencoded.
 */
export const registerUser = async (data: {
    email: string;
    password: string;
    name: string;
    surname: string;
}): Promise<void> => {
    await axiosInstance.post('/user', new URLSearchParams(data), {
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
    });
};

/**
 * Получение данных текущего авторизованного пользователя.
 * @returns объект пользователя с полями name, surname, email, favorites
 * 
 * @remarks
 * Используется после успешного логина для синхронизации Redux.
 */
export const fetchProfile = async (): Promise<User> => {
    const response = await axiosInstance.get<User>('/profile');
    return response.data;
};

/**
 * Выход из аккаунта.
 * 
 * @remarks
 * Сервер очищает сессионную cookie, после чего пользователь считается неавторизованным.
 */
export const logoutUser = async (): Promise<void> => {
    await axiosInstance.get('/auth/logout');
};