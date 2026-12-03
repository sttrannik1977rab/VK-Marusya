import { useState } from "react";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { addFavorite, removeFavorite } from '@/store/favoritesSlice';
import { addFavorite as addFavoriteApi, removeFavorite as removeFavoriteApi } from '@/api/favorites';
import type { Movie } from "@/types";

/**
 * Хук для действий над фильмом: избранное и модалка трейлера.
 *
 * Особенности:
 * - Избранное хранится в Redux массивом строковых ID, поэтому id фильма приводится к строке.
 * - Добавление/удаление из избранного — оптимистичное обновление: сначала меняем Redux,
 *   затем отправляем запрос к API; при ошибке откатываем изменение.
 * - Если пользователь не авторизован, вместо запроса открывается модалка авторизации.
 *
 * @param movie - текущий фильм или null, если он ещё не загружен.
 */
export const useMovieActions = (movie: Movie | null) => {
    const [isTrailerOpen, setIsTrailerOpen] = useState(false);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

    // Массив строковых ID фильмов в избранном.
    const favorites = useAppSelector((state) => state.favorites.ids);
    // Сравниваем строковые ID: movie.id — число, favorites — строки.
    const isFavorite = movie !== null && favorites.includes(String(movie.id));

    const dispatch = useAppDispatch();
    const isAuthenticated = useAppSelector((state) => state.user.isAuthenticated);

    const handleToggleFavorite = async () => {
        if (!movie) return;

        if (!isAuthenticated) {
            setIsAuthModalOpen(true);
            return;
        }

        const movieId = String(movie.id);

        if (isFavorite) {
            dispatch(removeFavorite(movieId)); // Оптимистичное обновление.
            try {
                await removeFavoriteApi(movieId);
            } catch (err) {
                dispatch(addFavorite(movieId)); // Откат при ошибке.
                console.error('Ошибка удаления из избранного:', err);
            }
        } else {
            dispatch(addFavorite(movieId)); // Оптимистичное обновление.
            try {
                await addFavoriteApi(movieId);
            } catch (err) {
                dispatch(removeFavorite(movieId)); // Откат при ошибке.
                console.error('Ошибка добавления в избранное:', err);
            }
        }
    };

    return {
        isTrailerOpen,
        setIsTrailerOpen,
        isFavorite,
        handleToggleFavorite,
        isAuthModalOpen,
        setIsAuthModalOpen,
    };
};