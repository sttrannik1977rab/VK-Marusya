/**
 * Главная страница: блок случайного фильма (HeroSection) и топ-10 фильмов.
 * Блоки загружаются независимо — ошибка или загрузка одного не влияет на другой.
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeroSection } from '@/components/movie/HeroSection/HeroSection';
import { MovieCard } from '@/components/cards/MovieCard/MovieCard';
import { fetchRandomMovie, fetchTopMovies } from '@/api/movies';
import type { Movie } from '@/types';
import { Loader } from '@/components/ui/Loader/Loader';
import './MainPage.css';

export const MainPage = () => {
    const navigate = useNavigate();

    const [randomMovie, setRandomMovie] = useState<Movie | null>(null);
    const [topMovies, setTopMovies] = useState<Movie[]>([]);

    // Раздельные состояния ошибок и загрузки: блоки не зависят друг от друга.
    const [randomMovieError, setRandomMovieError] = useState<string | null>(null);
    const [topMoviesError, setTopMoviesError] = useState<string | null>(null);
    const [isRandomLoading, setIsRandomLoading] = useState(true);
    const [isTopLoading, setIsTopLoading] = useState(true);

    const loadRandomMovie = async () => {
        setIsRandomLoading(true);
        setRandomMovieError(null);
        try {
            const movie = await fetchRandomMovie();
            setRandomMovie(movie);
        } catch (err) {
            console.error('Ошибка загрузки случайного фильма:', err);
            setRandomMovieError('Не удалось загрузить случайный фильм');
        } finally {
            setIsRandomLoading(false);
        }
    };

    const loadTopMovies = async () => {
        setIsTopLoading(true);
        setTopMoviesError(null);
        try {
            const movies = await fetchTopMovies();
            setTopMovies(movies);
        } catch (err) {
            console.error('Ошибка загрузки топ-10:', err);
            setTopMoviesError('Не удалось загрузить топ-10');
        } finally {
            setIsTopLoading(false);
        }
    };

    // Оба запроса стартуют параллельно при монтировании.
    useEffect(() => {
        const loadAll = async () => {
            Promise.all([loadRandomMovie(), loadTopMovies()])
        };
        loadAll();
    }, []);

    // Перезагружает только случайный фильм (кнопка «Обновить» в HeroSection).
    const handleRefreshRandom = () => {
        loadRandomMovie();
    };

    const handleGoToMovie = () => {
        if (randomMovie) {
            navigate(`/movie/${randomMovie.id}`);
        }
    };

    const handleMovieClick = (movieId: number) => {
        navigate(`/movie/${movieId}`);
    };

    return (
        <div className="main-page">
            <div className="main-page__random">
                {isRandomLoading ? (
                    <Loader size="large" />
                ) : randomMovieError ? (
                    <div className="main-page__error">{randomMovieError}</div>
                ) : randomMovie ? (
                    <HeroSection
                        movie={randomMovie}
                        onRefresh={handleRefreshRandom}
                        onGoToMovie={handleGoToMovie}
                    />
                ) : null}
            </div>

            <section className="main-page__top">
                <h2 className="main-page__top-title">Топ 10 фильмов</h2>
                {isTopLoading ? (
                    <Loader size="large" />
                ) : topMoviesError ? (
                    <div className="main-page__error">{topMoviesError}</div>
                ) : (
                    <div className="main-page__top-grid">
                        {topMovies.map((movie, index) => (
                            <MovieCard
                                key={movie.id}
                                movie={movie}
                                rank={index + 1}
                                onClick={() => handleMovieClick(movie.id)}
                            />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};