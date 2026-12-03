/**
 * Мета-данные фильма: рейтинг, год, жанры, длительность.
 * 
 * Используется в:
 * - Блоке "Случайный фильм" (variant="default")
 * - Карточках фильмов и поиске (variant="small")
 * 
 * Цвет плашки рейтинга зависит от значения tmdbRating.
 */

import type { Movie } from '@/types';
import { Icon } from '@/components/ui/Icon/Icon';
import './MovieMeta.css';

interface IMovieMetaProps {
    /** Объект фильма */
    movie: Movie;
    /** Вариант отображения: 'default' (крупный) или 'small' (мелкий) */
    variant: 'default' | 'small';
}

export const MovieMeta = ({ movie, variant = 'default' }: IMovieMetaProps) => {
    /**
     * Определяет CSS-класс для плашки рейтинга в зависимости от значения.
     * @param rating - рейтинг фильма (tmdbRating)
     * @returns имя класса (veryHigh, high, normal, low)
     */
    const getRatingClass = (rating: number): string => {
        if (rating >= 8) return 'veryHigh';
        if (rating >= 7) return 'high';
        if (rating >= 5) return 'normal';
        return 'low';
    }
    // Формируем классы в зависимости от варианта
    const metaClass = `movie-meta movie-meta--${variant}`;

    return (
        <div className={metaClass}>
            {/* Рейтинг со звездочкой (используем Icon) */}
            <div className={`movie-meta__rating movie-meta__rating--${getRatingClass(movie.tmdbRating)}`}>
                <Icon 
                    name="star"
                    size={variant === 'default' ? 16 : 10}
                    className='movie-meta__star'
                />  
                <span>{movie.tmdbRating.toFixed(1)}</span>
            </div>
            {/* Год, жанры, длительность */}
            <div className="movie-meta__info">
                <span>{movie.releaseYear}</span>
                <span>{movie.genres.join(', ')}</span>
                <span>{movie.runtime} мин</span>
            </div>
        </div>
    );
};