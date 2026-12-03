/**
 * Шапка сайта (header).
 * 
 * Содержит:
 * - Логотип (ссылка на главную)
 * - Навигацию (Главная, Жанры) — на десктопе
 * - Поиск (поле) — на десктопе и планшете
 * - Кнопку "Войти" / имя пользователя (авторизация)
 * - Мобильные иконки (меню, поиск, пользователь) — на мобилке
 * 
 * При клике на иконку меню открывается выпадающее мобильное меню.
 * При клике на иконку поиска открывается оверлей с поиском.
 * При клике на иконку пользователя — переход в аккаунт или открытие модалки авторизации.
 */

import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Logo } from '@/components/ui/Logo/Logo';
import { Search } from '@/components/ui/Search/Search';
import { Button } from '@/components/ui/Button/Button';
import { Icon } from '@/components/ui/Icon/Icon';
import { AuthModal } from '@/components/auth/AuthModal/AuthModal';
import { useState } from 'react';
import { useAppSelector } from '@/store/hooks';
import './Header.css';

export const Header = () => {
    // Состояние для открытия модалки авторизации
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    // Состояние для открытия мобильного меню (бургер)
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    // Состояние для открытия оверлея с поиском (мобилка)
    const [isSearchInputOpen, setSearchInputOpen] = useState(false);

    // Данные пользователя из Redux
    const user = useAppSelector((state) => state.user.user);
    const isAuthenticated = useAppSelector((state) => state.user.isAuthenticated);

    const navigate = useNavigate();
    const location = useLocation();
    const isAccountPage = location.pathname === '/account';

    return (
        <>
            <header className="header">
                <div className="header__container">
                    <div className="header__wrapper">
                        {/* Логотип (ссылка на главную) */}
                        <Link to="/" className="header__logo-link">
                            <Logo variant="white" />
                        </Link>

                        {/* Центральный блок: навигация + поиск (десктоп) */}
                        <div className="header__center">
                            <nav className="header__nav">
                                <NavLink
                                    to="/"
                                    className={({ isActive }) =>
                                        `header__text-link ${isActive ? 'header__text-link--active' : ''}`
                                    }
                                >
                                    Главная
                                </NavLink>
                                <NavLink
                                    to="/genres"
                                    className={({ isActive }) =>
                                        `header__text-link ${isActive ? 'header__text-link--active' : ''}`
                                    }
                                >
                                    Жанры
                                </NavLink>
                            </nav>

                            <div className="header__search-wrapper">
                                <Search />
                            </div>
                        </div>

                        {/* Правый блок: авторизация + мобильные иконки */}
                        <div className="header__auth-wrapper">
                            {/* Авторизация (десктоп) */}
                            <div className="header__auth">
                                {isAuthenticated && user ? (
                                    <Button
                                        className={`header__text-link ${isAccountPage ? 'header__text-link--active' : ''}`}
                                        variant="transparent"
                                        onClick={() => navigate('/account')}
                                    >
                                        {user.name}
                                    </Button>
                                ) : (
                                    <Button
                                        className="header__text-link"
                                        variant="transparent"
                                        onClick={() => setIsAuthModalOpen(true)}
                                    >
                                        Войти
                                    </Button>
                                )}
                            </div>

                            {/* Мобильные иконки (планшет и мобилка) */}
                            <div className="header__mobile-actions">
                                <Button
                                    variant="transparent"
                                    className="header__icon-btn header__icon-btn--menu"
                                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                                    aria-label="Меню"
                                >
                                    <Icon name="menu" size={24} />
                                </Button>

                                <Button
                                    variant="transparent"
                                    className="header__icon-btn header__icon-btn--search"
                                    onClick={() => setSearchInputOpen(true)}
                                    aria-label="Поиск"
                                >
                                    <Icon name="search" size={24} />
                                </Button>

                                <Button
                                    variant="transparent"
                                    className="header__icon-btn header__icon-btn--user"
                                    onClick={() => {
                                        if (isAuthenticated) {
                                            navigate('/account');
                                        } else {
                                            setIsAuthModalOpen(true);
                                        }
                                    }}
                                    aria-label={isAuthenticated ? 'Аккаунт' : 'Войти'}
                                >
                                    <Icon name={isAuthenticated ? 'person-filled' : 'person'} size={24} />
                                </Button>
                            </div>
                        </div>

                        {/* Выпадающее мобильное меню */}
                        {isMenuOpen && (
                            <nav className="header__mobile-menu">
                                <NavLink
                                    to="/"
                                    className={({ isActive }) =>
                                        `header__mobile-link ${isActive ? 'header__mobile-link--active' : ''}`
                                    }
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Главная
                                </NavLink>
                                <NavLink
                                    to="/genres"
                                    className={({ isActive }) =>
                                        `header__mobile-link ${isActive ? 'header__mobile-link--active' : ''}`
                                    }
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Жанры
                                </NavLink>
                            </nav>
                        )}

                        {/* Оверлей с поиском (мобилка) */}
                        {isSearchInputOpen && (
                            <div className="search-overlay">
                                <Search
                                    onClose={() => setSearchInputOpen(false)}
                                    alwaysVisible={true}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* Модалка авторизации (монтируется только при открытии) */}
            {isAuthModalOpen && (
                <AuthModal
                    isOpen={isAuthModalOpen}
                    onClose={() => setIsAuthModalOpen(false)}
                />
            )}
        </>
    );
};