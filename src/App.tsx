import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { Loader } from "@/components/ui/Loader/Loader";

import { Header } from "@/components/layout/Header/Header";
import { Footer } from "@/components/layout/Footer/Footer";

import { MainPage } from "@/pages/MainPage/MainPage";
import { MoviePage } from "@/pages/MoviePage/MoviePage";
import { GenrePage } from "@/pages/GenrePage/GenrePage";
import { GenresPage } from "@/pages/GenresPage/GenresPage";
import { AccountPage } from "@/pages/AccountPage/AccountPage";

import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setUser, setAuthChecked } from "@/store/userSlice";
import { setFavorites } from '@/store/favoritesSlice';
import { fetchProfile } from "@/api/auth";

import './App.css';

/**
 * Корневой компонент: проверка сессии, роутинг и общий layout.
 *
 * Особенности:
 * - При старте запрашивается профиль: если сессия жива — пользователь и избранное
 *   восстанавливаются в Redux, иначе отмечается, что проверка завершена.
 * - Пока isAuthChecked === false, показывается лоадер — так избегаем «мигания»
 *   гостевого интерфейса у авторизованного пользователя и ложных редиректов.
 */
function App() {
    const dispatch = useAppDispatch();
    const isAuthChecked = useAppSelector((state) => state.user.isAuthChecked);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const user = await fetchProfile();
                dispatch(setUser(user));
                dispatch(setFavorites(user.favorites)); // Избранное синхронизируется с профилем.
            } catch(err) {
                console.error('Ошибка проверки авторизации:', err);
                // Сессии нет или она истекла.
                dispatch(setAuthChecked());
            }
        };
        checkAuth();
    }, [dispatch]);

    // Ждём завершения проверки сессии перед рендером роутера.
    if (!isAuthChecked) {
        return <Loader size="large" />; 
    }
    return (
        <Router>
            <div className="app">
                <Header />
                <div className="app__container">
                    <main className="app__main">
                        <Routes>
                            <Route path="/" element={<MainPage />} />
                            <Route path="/account" element={<AccountPage />} />
                            <Route path="/movie/:id" element={<MoviePage />} />
                            <Route path="/genres" element={<GenresPage />} />
                            <Route path="/genres/:genre" element={<GenrePage />} />
                        </Routes>
                    </main>
                    <Footer />
                </div>                
            </div>
        </Router>
    );
}

export default App;