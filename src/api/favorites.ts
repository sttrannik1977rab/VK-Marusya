/**
 * API для работы с избранными фильмами.
 * 
 * Все методы используют общий экземпляр axios с настроенной сессионной авторизацией.
 */

import axiosInstance from './axiosInstance';
import type { Movie } from '@/types';

/**
 * Получение списка избранных фильмов текущего пользователя.
 * @returns массив объектов фильмов
 */
export const fetchFavorites = async (): Promise<Movie[]> => {
    const response = await axiosInstance.get<Movie[]>('/favorites');
    return response.data;
};

/**
 * Добавление фильма в избранное.
 * @param movieId - ID фильма (строка, как требует API)
 * 
 * @remarks
 * API ожидает данные в формате application/x-www-form-urlencoded,
 * поэтому используется URLSearchParams.
 */
export const addFavorite = async (movieId: string): Promise<void> => {
    await axiosInstance.post(
        '/favorites',
        new URLSearchParams({ id: movieId }),
        {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
        }
    );
};

/**
 * Удаление фильма из избранного.
 * @param movieId - ID фильма (строка)
 */
export const removeFavorite = async (movieId: string): Promise<void> => {
    await axiosInstance.delete(`/favorites/${movieId}`);
};