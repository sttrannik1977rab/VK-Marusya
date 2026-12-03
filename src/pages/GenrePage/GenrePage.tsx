import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchMovies } from '@/api/movies';
import { MovieCard } from '@/components/cards/MovieCard/MovieCard';
import { Button } from '@/components/ui/Button/Button';
import { Icon } from '@/components/ui/Icon/Icon';
import { Loader } from '@/components/ui/Loader/Loader';
import { genreTranslations } from '@/utils/genreTranslations';
import type { Movie } from '@/types';
import './GenrePage.css';

/**
 * Страница конкретного жанра: сетка фильмов с пагинацией.
 *
 * Особенности:
 * - Жанр берётся из URL (/genres/:genre).
 * - Первая загрузка показывает полноэкранный лоадер; последующие — догружают карточки.
 * - Если сервер вернул меньше 10 фильмов, считается, что список закончился (hasMore = false).
 * - Название жанра переводится через genreTranslations; при отсутствии перевода — оригинал.
 */
export const GenrePage = () => {
    // Жанр из URL (например, /genres/scifi → genre = "scifi").
    const { genre } = useParams<{ genre: string }>();
    const navigate = useNavigate();

    const [movies, setMovies] = useState<Movie[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);

    // Перезапрашиваем при смене жанра или страницы.
    useEffect(() => {
        const loadMovies = async () => {
            if (!genre) return;
            setIsLoading(true);
            try {
                const data = await fetchMovies({ genre, count: 10, page });
                // Меньше 10 — фильмы закончились.
                if (data.length < 10) setHasMore(false);
                // Первая страница заменяет список, последующие — дополняют.
                setMovies((prev) => (page === 1 ? data : [...prev, ...data]));
            } catch (err) {
                console.error('Ошибка загрузки фильмов:', err);
                setError('Не удалось загрузить фильмы');
            } finally {
                setIsLoading(false);
            }
        };
        loadMovies();
    }, [genre, page]);

    // Полноэкранный лоадер — только для первой загрузки.
    if (isLoading && page === 1) {
        return <Loader size="large" />;
    }

    if (error) {
        return <div className="genre-page__error">{error}</div>;
    }

    return (
        <div className="genre-page">
            <Button
                className="genre-page__back-btn"
                variant="transparent"
                icon={<Icon name="arrow-left" />}
                onClick={() => navigate('/genres')}
            >
                {/* Перевод жанра по ключу; если перевода нет — показываем оригинал. */}
                {genreTranslations[genre || ''] || genre}
            </Button>

            <div className="genre-page__grid">
                {movies.map((movie) => (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                        onClick={() => navigate(`/movie/${movie.id}`)}
                    />
                ))}
            </div>

            {hasMore && (
                <div className="genre-page__more">
                    <Button
                        className="genre-page__more-btn"
                        variant="primary"
                        onClick={() => setPage((prev) => prev + 1)}
                        disabled={isLoading}
                    >
                        {isLoading ? 'Загрузка...' : 'Показать ещё'}
                    </Button>
                </div>
            )}
        </div>
    );
}