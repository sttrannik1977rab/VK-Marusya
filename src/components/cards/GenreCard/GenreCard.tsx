/**
 * Карточка жанра.
 * 
 * Отображает изображение (или заглушку, если картинки нет) и название жанра.
 * Используется на странице списка жанров.
 */

import './GenreCard.css';

interface IGenreCardProps {
    /** Английское название жанра (для alt-атрибута) */
    genre: string;
    /** Русское название (для отображения) */
    title: string;
    /** URL изображения (или null, если картинки нет) */
    imageUrl: string | null;
    /** Обработчик клика (переход на страницу жанра) */
    onClick?: () => void;
}

export const GenreCard = ({ title, imageUrl, onClick }: IGenreCardProps) => {
    return (
        <div className="genre-card" onClick={onClick}>
            <div className="genre-card__image-wrapper">
                {imageUrl ? (
                    <img src={imageUrl} alt={title} className="genre-card__image" />
                ) : (
                    <div className="genre-card__missing">Изображение отсутствует</div>
                )}
            </div>
            <div className="genre-card__title">{title}</div>
        </div>
    );
};