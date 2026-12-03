/**
 * Карточка фильма.
 * 
 * Используется в:
 * - Блоке "Топ 10" на главной странице (с цифрой места)
 * - Сетке фильмов на странице жанра
 * - Избранном на странице аккаунта (с кнопкой удаления)
 */

import type { Movie } from '@/types';
import { CloseButton } from '@/components/ui/CloseButton/CloseButton';
import './MovieCard.css';

interface IMovieCardProps {
    /** Объект фильма (постер, название, рейтинг и т.д.) */
    movie: Movie;
    /** Номер места в топе (если передан — показывается цифра) */
    rank?: number;
    /** Обработчик клика по карточке (переход на страницу фильма) */
    onClick?: () => void;
    /** Показывать ли кнопку удаления (для избранного) */
    showRemove?: boolean;
    /** Обработчик удаления из избранного */
    onRemove?: () => void;
}

export const MovieCard = ({
    movie,
    rank,
    onClick,
    showRemove = false,
    onRemove,
}: IMovieCardProps) => {
    return (
        <div className="movie-card" onClick={onClick}>
            <div className="movie-card__poster-container">
                <img
                    className="movie-card__poster"
                    src={movie.posterUrl}
                    alt={movie.title}
                />
            </div>

            {/* Цифра места в топе (только если передан rank) */}
            {rank && (
                <div className="movie-card__rank-wrapper">
                    <span className="movie-card__rank">{rank}</span>
                </div>
            )}

            {/* Кнопка удаления (только если передан showRemove) */}
            {showRemove && onRemove && (
                <div className="movie-card__remove-btn">
                    <CloseButton
                        onClick={(e) => {
                            e.stopPropagation(); // Предотвращаем переход на страницу фильма
                            onRemove();
                        }}
                        circleSize="medium"
                        ariaLabel="Удалить из избранного"
                    />
                </div>
            )}
        </div>
    );
};