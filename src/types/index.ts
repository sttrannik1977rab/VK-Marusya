/**
 * Глобальные типы данных приложения.
 * Описывают структуру данных, которые приходят с сервера или отправляются на него.
 * Единый источник типов — используется в API, Redux и компонентах.
 */

/** Пользователь (ответ GET /profile). */
export interface User {
    name: string;
    surname: string;
    email: string;
    favorites: string[];
}

/** Данные для авторизации (POST /auth/login). */
export interface AuthInfo {
    email: string;
    password: string;
}

/** Данные для регистрации (POST /user). */
export interface RegisterData {
    email: string;
    password: string;
    name?: string;
    surname?: string;
}

/** Ответ сервера при успешном действии (логин/логаут). */
export interface SuccessfulResult {
    result: boolean;
}

/** Ответ сервера при ошибке. */
export interface ApiError {
    error: string;
}

/** Фильм (схема Movie из документации API). */
export interface Movie {
    id: number;
    title: string;
    originalTitle: string;
    language: string;
    releaseYear: number;
    releaseData: string;
    genres: string[];
    plot: string; 
    runtime: string;
    budget: string;
    revenue: string;
    homepage: string;
    status: string;
    posterUrl: string;
    backdropUrl: string;
    trailerYouTubeId: number;
    tmdbRating: number; // Рейтинг IMDb/TMDB
    searchL: string;
    keywords: string[];
    countriesOfOrigin: string[];
    languages: string[];
    cast: string[];
    director: string;
    production: string;
    awardsSummary: string;
}