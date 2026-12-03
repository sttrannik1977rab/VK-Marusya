/** */
import { useState, useEffect } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { logout } from '@/store/userSlice';
import { removeFavorite, clearFavorites } from '@/store/favoritesSlice';
import { logoutUser } from '@/api/auth'; 
import { Button } from '@/components/ui/Button/Button';
import { Icon } from '@/components/ui/Icon/Icon';
import { Loader } from '@/components/ui/Loader/Loader';
import { fetchFavorites, removeFavorite as removeFavoriteApi } from '@/api/favorites';
import { MovieCard } from '@/components/cards/MovieCard/MovieCard'; 
import { useMediaQuery } from '@/hooks/useMediaQuery';
import type { Movie } from '@/types';
import './AccountPage.css';

type TTab = 'favorites' | 'settings';

/**
 * Страница аккаунта: избранные фильмы и настройки профиля.
 *
 * Особенности:
 * - Пока не завершена проверка авторизации (isAuthChecked), показывается лоадер.
 * - Неавторизованный пользователь редиректится на главную через <Navigate replace />.
 * - Избранное загружается с API при монтировании; удаление синхронизирует API, Redux и локальное состояние.
 * - При выходе Redux очищается в любом случае — даже если запрос logoutUser упал.
 */
export const AccountPage = () => {
    const [activeTab, setActiveTab] = useState<TTab>('favorites');
    const [favorites, setFavorites] = useState<Movie[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const user = useAppSelector((state) => state.user.user);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    // На мобилке тексты вкладок короче.
    const isMobile = useMediaQuery('(max-width: 768px)');

    // Загрузка избранных фильмов при монтировании.
    useEffect(() => {
        const loadfavorites = async () => {
            try {
                const movies = await fetchFavorites();
                setFavorites(movies);
            } catch (error) {
                console.error('Ошибка загрузки избранного:', error)
            } finally {
                setIsLoading(false);
            }
        };

        loadfavorites();
    }, []);

    const isAuthChecked = useAppSelector((state) => state.user.isAuthChecked);

    // Ждём завершения проверки авторизации, чтобы не редиректить авторизованного пользователя.
    if (!isAuthChecked) {
        return <Loader size="large" />;
    }
    if (!user) {
        return <Navigate to="/" replace />;
    }

    const handleRemoveFavorite = async (movieId: number) => {
        try {
            await removeFavoriteApi(String(movieId));
            dispatch(removeFavorite(String(movieId)));
            // Синхронизируем локальный список с сервером.
            setFavorites((prev) => prev.filter((m) => m.id !== movieId));
        } catch (err) {
            console.error('Ошибка удаления из избранного:', err);
        }
    };

    const handleLogout = async () => {
        try {
            // Запрос очищает cookie сессии на сервере.
            await logoutUser();
        } catch (error) {
            console.error('Ошибка выхода:', error)
        } finally {
            // Локальное состояние чистим в любом случае — иначе пользователь «застрянет» в аккаунте.
            dispatch(logout());
            dispatch(clearFavorites());
            navigate('/');
        }
    };

    return (
        <div className="account-page">
            <h1 className="account-page__title">Мой аккаунт</h1>

            <div className="account-page__tabs">
                <Button
                    variant="transparent"
                    icon={<Icon name="heart" className="account-page__icon-heart"/>}
                    className={`account-page__tab ${activeTab === 'favorites' ? 'account-page__tab--active' : ''}`}
                    onClick={() => setActiveTab('favorites')}
                >
                    {isMobile ? 'Избранное' : 'Избранные фильмы'}
                </Button>
                <Button
                    variant='transparent'
                    icon={<Icon name="person" className="account-page__icon-person"/>}
                    className={`account-page__tab ${activeTab === 'settings' ? 'account-page__tab--active' : ''}`}
                    onClick={() => setActiveTab('settings')}
                >
                    {isMobile ? 'Настройки' : 'Настройка аккаунта'}
                </Button>
            </div>

            {activeTab === 'favorites' && (
                <div className="account-page__content">
                    {isLoading ? (
                        <Loader size="large" />
                    ) : favorites.length === 0 ? (
                        <p className="account-page__empty">У вас пока нет избранных фильмов</p>
                    ) : (
                        <div className="account-page__favorites-grid">
                            {favorites.map((movie) => (
                                <MovieCard
                                    key={movie.id}
                                    movie={movie}
                                    showRemove={true}
                                    onRemove={() => handleRemoveFavorite(movie.id)}
                                    onClick={() => navigate(`/movie/${movie.id}`)}
                                />    
                            ))}
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'settings' && (
                <div className="account-page__content">
                    <ul className="account-page__content-list">
                        <li className="account-page__content-item">
                            <div className="account-page__icon">
                                {user.name.charAt(0).toUpperCase()}{user.surname.charAt(0).toUpperCase()}
                            </div>
                            <div className="account-page__info">
                                <span className="account-page__info-point">Имя Фамилия</span>
                                <span className="account-page__info-details">{user.name} {user.surname}</span>
                            </div>
                        </li>
                        <li className="account-page__content-item">
                            <div className="account-page__icon">
                                <Icon name='envelope'/>
                            </div>
                            <div className="account-page__info">
                                <span className="account-page__info-point">Электронная почта</span>
                                <span className="account-page__info-details">{user.email}</span>
                            </div>
                        </li>
                    </ul>
                    <Button
                        variant="primary"
                        className="account-page__logout__btn"
                        onClick={handleLogout}
                    >
                        Выйти из аккаунта
                    </Button>
                </div>    
            )}
        </div>
    );
}