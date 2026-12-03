/**
 * Блок с подробной информацией о фильме.
 * 
 * Отображает:
 * - Постер
 * - Мета-данные (рейтинг, год, жанры, длительность)
 * - Заголовок и описание
 * - Кнопки действий (передаются через пропс actions)
 * 
 * Используется на странице фильма и в блоке "Случайный фильм" на главной.
 */

import type { ReactNode } from 'react';
import { MovieMeta } from '../MovieMeta/MovieMeta';
import type { Movie } from '@/types';
import './MovieDetails.css';

interface IMovieDetailsProps {
    /** Объект фильма (постер, название, описание и т.д.) */
    movie: Movie;
    /** Кнопки действий (Трейлер, О фильме, Сердечко, Обновить) */
    actions: ReactNode;
}

export const MovieDetails = ({ movie, actions }: IMovieDetailsProps) => {
    return (
        <div className="movie-details">
            <div className="movie-details__content">
                {/* Информация о фильме */}
                <div className="movie-details__info">
                    <MovieMeta movie={movie} variant="default" />
                    <h2 className="movie-details__title" title={movie.title}>
                        {movie.title}
                    </h2>
                    <p className="movie-details__plot">{movie.plot}</p>
                </div>

                {/* Кнопки действий */}
                <div className="movie-details__actions">{actions}</div>
            </div>

            {/* Постер */}
            <div className="movie-details__poster-container">
                <img
                    src={movie.posterUrl}
                    alt={movie.title}
                    className="movie-details__poster"
                />
            </div>
        </div>
    );
};