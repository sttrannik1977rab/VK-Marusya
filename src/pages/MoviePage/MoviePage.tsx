/**
 * Страница фильма: загружает фильм по id из URL и показывает
 * постер, информацию, трейлер и кнопку избранного.
 */
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useMovieActions } from "@/hooks/useMovieActions";
import { fetchMovieById } from '@/api/movies';
import type { Movie } from "@/types";
import { MovieDetails } from "@/components/movie/MovieDetails/MovieDetails";
import { TrailerModal } from "@/components/ui/TrailerModal/TrailerModal";
import { AuthModal } from '@/components/auth/AuthModal/AuthModal';
import { Button } from "@/components/ui/Button/Button";
import { Icon } from "@/components/ui/Icon/Icon";
import { Loader } from "@/components/ui/Loader/Loader";
import './MoviePage.css';

export const MoviePage = () => {
    const { id } = useParams<{ id: string }>();

    const [movie, setMovie] = useState<Movie | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Перезагрузка при смене id (переход между фильмами без размонтирования).
    useEffect(() => {
        const loadMovie = async () => {
            if (!id) return;
            setIsLoading(true);
            setError(null);
            try {
                const data = await fetchMovieById(Number(id));
                setMovie(data);
            } catch (err) {
                console.error('Ошибка загрузки фильма:', err);
                setError('Фильм не найден');
            } finally {
                setIsLoading(false);
            }
        };
        loadMovie();
    }, [id])

    const {
        isTrailerOpen,
        setIsTrailerOpen,
        isFavorite,
        handleToggleFavorite,
        isAuthModalOpen,
        setIsAuthModalOpen,
    } = useMovieActions(movie);

    if (isLoading) {
        return <Loader size="large" />;
    }

    if (error || !movie) {
        return <div className="movie-page__error">{error || 'Фильм не найден'}</div>;
    }

    // Данные для блока «О фильме».
    const aboutItems = [
        { label: 'Язык оригинала', value: movie.language },
        { label: 'Бюджет', value: movie.budget },
        { label: 'Выручка', value: movie.revenue },
        { label: 'Режиссер', value: movie.director },
        { label: 'Продюсер', value: movie.production },
        { label: 'Награды', value: movie.awardsSummary },
    ];

    // Кнопки передаются в MovieDetails как готовый JSX.
    const actions = (
        <>
            <Button
                className="movie-page__button-primary" 
                variant="primary" 
                onClick={() => setIsTrailerOpen(true)}
                aria-label="Просмотр трейлера"
            >
                Трейлер
            </Button>
            <Button 
                variant="icon"
                onClick={handleToggleFavorite}
                aria-label={isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
            >
                <Icon 
                    name={isFavorite ? 'heart-filled' : 'heart'} 
                    className="movie-page__heart-icon"
                />    
            </Button>
        </>
    );

    return (
        <div className="movie-page">
            <MovieDetails movie={movie} actions={actions} />

            <div className="movie-page__about">
                <h3 className="movie-page__about-title">О фильме</h3>
                <ul className="movie-page__about-list">
                    {aboutItems.map((item) => (
                        <li key={item.label} className="movie-page__about-item">
                            <span className="movie-page__about-label">{item.label}</span>
                            <span className="movie-page__about-value">{item.value}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Модалки монтируются только при открытии — YouTube-плеер не создаётся впустую. */}
            {isTrailerOpen &&
                <TrailerModal
                    isOpen={isTrailerOpen}
                    onClose={() => setIsTrailerOpen(false)}
                    trailerYouTubeId={String(movie.trailerYouTubeId)}
                    title={movie.title}
                />
            }

            {isAuthModalOpen && 
                <AuthModal
                    isOpen={isAuthModalOpen}
                    onClose={() => setIsAuthModalOpen(false)}
                />
            }

        </div>
    );
}