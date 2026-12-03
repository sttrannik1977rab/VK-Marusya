import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchGenres } from '@/api/movies';
import { GenreCard } from '@/components/cards/GenreCard/GenreCard';
import { genreTranslations } from '@/utils/genreTranslations';
import { Loader } from '@/components/ui/Loader/Loader';
import './GenresPage.css';

// Динамический импорт картинок жанров (Vite).
// import.meta.glob возвращает объект вида:
// { '/src/assets/images/genres/drama.jpg': { default: '...' }, ... }
const genreImages = import.meta.glob('@/assets/images/genres/*.jpg', { eager: true });

/**
 * Возвращает URL картинки для жанра по его имени или null, если картинки нет.
 * Ключи import.meta.glob — абсолютные пути от корня проекта, поэтому собираем путь вручную.
 */
const getGenreImage = (genre: string): string | null => {
    const key = `/src/assets/images/genres/${genre}.jpg`;
    const imageModule = genreImages[key];
    return imageModule ? (imageModule as { default: string }).default : null;
};

/**
 * Страница со списком всех жанров.
 *
 * Особенности:
 * - Жанры загружаются с API при монтировании; названия переводятся через genreTranslations.
 * - Картинки подтягиваются динамически через import.meta.glob (Vite) — не нужно импортировать каждую вручную.
 * - Если для жанра нет картинки, GenreCard получает imageUrl = null.
 */
export const GenresPage = () => {
    const [genres, setGenres] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const loadGenres = async () => {
            try {
                const data = await fetchGenres();
                setGenres(data);
            } catch (err) {
                console.error('Ошибка загрузки жанров:', err);
                setError('Не удалось загрузить жанры');
            } finally {
                setIsLoading(false);
            }
        };
        loadGenres();
    }, []);

    if (isLoading) {
        return <Loader size="large" />;
    }

    if (error) {
        return <div className="genres-page__error">{error}</div>;
    }

    return (
        <div className="genres-page">
            <h1 className="genres-page__title">Жанры фильмов</h1>
            <ul className="genres-page__grid">
                {genres.map((genre) => {
                    const imageUrl = getGenreImage(genre);
                    return (
                        <li key={genre} className="genres-page__item">
                            <GenreCard
                                genre={genre}
                                title={genreTranslations[genre] || genre}
                                imageUrl={imageUrl}
                                onClick={() => navigate(`/genres/${genre}`)}
                            />
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}