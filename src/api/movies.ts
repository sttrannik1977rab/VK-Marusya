/**
 * API для работы с фильмами.
 * 
 * Все методы используют общий экземпляр axios с настроенной сессионной авторизацией.
 */

import axiosInstance from '@/api/axiosInstance';
import type { Movie } from '@/types';

/**
 * Получение случайного фильма.
 * Используется на главной странице для блока "Случайный фильм".
 */
export const fetchRandomMovie = async (): Promise<Movie> => {
    const response = await axiosInstance.get<Movie>('/movie/random');
    return response.data;
};

/**
 * Получение топ-10 фильмов по рейтингу IMDb.
 */
export const fetchTopMovies = async (): Promise<Movie[]> => {
    const response = await axiosInstance.get<Movie[]>('/movie/top10');
    return response.data;
};

/**
 * Получение списка всех жанров.
 * @returns массив строк с названиями жанров (например, ['drama', 'comedy'])
 */
export const fetchGenres = async (): Promise<string[]> => {
    const response = await axiosInstance.get<string[]>('/movie/genres');
    return response.data;
};

/**
 * Получение фильмов по заданным фильтрам.
 * @param params - объект с параметрами запроса
 * @param params.count - количество фильмов (по умолчанию 50)
 * @param params.page - номер страницы (для пагинации)
 * @param params.title - фильтр по названию
 * @param params.genre - фильтр по жанру
 */
export const fetchMovies = async (params: {
    count?: number;
    page?: number;
    title?: string;
    genre?: string;
}): Promise<Movie[]> => {
    const response = await axiosInstance.get<Movie[]>('/movie', { params });
    return response.data;
};

/**
 * Получение фильма по его ID.
 * @param movieId - ID фильма
 */
export const fetchMovieById = async (movieId: number): Promise<Movie> => {
    const response = await axiosInstance.get<Movie>(`/movie/${movieId}`);
    return response.data;
};