/**
 * Блок "Случайный фильм" на главной странице.
 * 
 * Отображает постер, информацию о фильме и кнопки:
 * - Трейлер (открывает модалку с YouTube)
 * - О фильме (переход на страницу фильма)
 * - Сердечко (добавление/удаление из избранного)
 * - Обновить (запрос нового случайного фильма)
 * 
 * Вся логика (трейлер, избранное, авторизация) вынесена в хук useMovieActions.
 */

import { useMovieActions } from '@/hooks/useMovieActions';
import { MovieDetails } from '../MovieDetails/MovieDetails';
import { Button } from '@/components/ui/Button/Button';
import { Icon } from '@/components/ui/Icon/Icon';
import { TrailerModal } from '@/components/ui/TrailerModal/TrailerModal';
import { AuthModal } from '@/components/auth/AuthModal/AuthModal';
import type { Movie } from '@/types';
import './HeroSection.css';

interface IHeroSectionProps {
    /** Объект фильма (постер, название, описание и т.д.) */
    movie: Movie;
    /** Переход на страницу фильма (кнопка "О фильме") */
    onGoToMovie: () => void;
    /** Запрос нового случайного фильма (кнопка "Обновить") */
    onRefresh: () => void;
}

export const HeroSection = ({
    movie,
    onGoToMovie,
    onRefresh,
}: IHeroSectionProps) => {
    // Логика (трейлер, избранное, авторизация) — в кастомном хуке
    const {
        isTrailerOpen,
        setIsTrailerOpen,
        isFavorite,
        handleToggleFavorite,
        isAuthModalOpen,
        setIsAuthModalOpen,
    } = useMovieActions(movie);

    // Кнопки для MovieDetails
    const actions = (
        <>
            <Button
                variant="primary"
                onClick={() => setIsTrailerOpen(true)}
                aria-label="Просмотр трейлера"
            >
                Трейлер
            </Button>
            <Button
                variant="secondary"
                onClick={onGoToMovie}
                aria-label="Информация о фильме"
            >
                О фильме
            </Button>
            <Button
                variant="icon"
                onClick={handleToggleFavorite}
                aria-label={isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
            >
                <Icon
                    name={isFavorite ? 'heart-filled' : 'heart'}
                    className="hero__heart-icon"
                />
            </Button>
            <Button
                variant="icon"
                onClick={onRefresh}
                aria-label="Случайный фильм"
            >
                <Icon name="refresh" size={20} />
            </Button>
        </>
    );

    return (
        <section className="hero">
            {/* Постер + информация + кнопки */}
            <MovieDetails movie={movie} actions={actions} />

            {/* Модалка трейлера (монтируется только при открытии) */}
            {isTrailerOpen && (
                <TrailerModal
                    isOpen={isTrailerOpen}
                    onClose={() => setIsTrailerOpen(false)}
                    trailerYouTubeId={String(movie.trailerYouTubeId)}
                    title={movie.title}
                />
            )}

            {/* Модалка авторизации (монтируется только при открытии) */}
            {isAuthModalOpen && (
                <AuthModal
                    isOpen={isAuthModalOpen}
                    onClose={() => setIsAuthModalOpen(false)}
                />
            )}
        </section>
    );
};