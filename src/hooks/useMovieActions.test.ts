import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useMovieActions } from './useMovieActions';
import { addFavorite, removeFavorite } from '@/api/favorites';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import type { Movie } from '@/types';
import type { RootState } from '@/store';

// Мокаем Redux-хуки: useAppSelector возвращает данные, useAppDispatch — dispatch.
vi.mock('@/store/hooks', () => ({
    useAppSelector: vi.fn(),
    useAppDispatch: vi.fn(),
}));

// Мокаем API-функции избранного.
vi.mock('@/api/favorites', () => ({
    addFavorite: vi.fn(),
    removeFavorite: vi.fn(),
}));

describe('useMovieActions', () => {
    // Тестовый фильм (упрощённый).
    const mockMovie = {
        id: 1,
        title: 'Test Movie',
        trailerYouTubeId: 'test123',
    } as unknown as Movie;

    // Сбрасываем историю вызовов и настройки моков перед каждым тестом.
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('должен возвращать isFavorite = true, если фильм в избранном', () => {
        vi.mocked(useAppSelector).mockImplementation((selector: (state: RootState) => unknown) => {
            const state = {
                favorites: { ids: ['1'] },
                user: { isAuthenticated: true },
            } as RootState;
            return selector(state);
        });

        const { result } = renderHook(() => useMovieActions(mockMovie));
        expect(result.current.isFavorite).toBe(true);
    });

    it('должен вызывать API и dispatch при добавлении в избранное', async () => {
        vi.mocked(useAppSelector).mockImplementation((selector: (state: RootState) => unknown) => {
            const state = {
                favorites: { ids: [] },
                user: {
                    user: null,
                    isAuthenticated: true,
                    isAuthChecked: true,
                },
            } as RootState;
            return selector(state);
        });

        const mockDispatch = vi.fn();
        vi.mocked(useAppDispatch).mockReturnValue(mockDispatch);

        const { result } = renderHook(() => useMovieActions(mockMovie));

        await act(async () => {
            await result.current.handleToggleFavorite();
        });

        expect(mockDispatch).toHaveBeenCalled();
        expect(vi.mocked(addFavorite)).toHaveBeenCalledWith('1');
    });

    it('должен открывать модалку авторизации, если не авторизован', async () => {
        vi.mocked(useAppSelector).mockImplementation((selector: (state: RootState) => unknown) => {
            const state = {
                favorites: { ids: [] },
                user: {
                    user: null,
                    isAuthenticated: false,
                    isAuthChecked: true,
                },
            } as RootState;
            return selector(state);
        });

        const mockDispatch = vi.fn();
        vi.mocked(useAppDispatch).mockReturnValue(mockDispatch);

        const { result } = renderHook(() => useMovieActions(mockMovie));

        await act(async () => {
            await result.current.handleToggleFavorite();
        });

        expect(result.current.isAuthModalOpen).toBe(true);
    });

    it('должен вызывать API и dispatch при удалении из избранного', async () => {
        vi.mocked(useAppSelector).mockImplementation((selector: (state: RootState) => unknown) => {
            const state = {
                favorites: { ids: ['1'] }, // Фильм в избранном — сценарий удаления.
                user: { isAuthenticated: true },
            } as RootState;
            return selector(state);
        });

        const mockDispatch = vi.fn();
        vi.mocked(useAppDispatch).mockReturnValue(mockDispatch);

        const { result } = renderHook(() => useMovieActions(mockMovie));

        await act(async () => {
            await result.current.handleToggleFavorite();
        });

        expect(mockDispatch).toHaveBeenCalled();
        expect(vi.mocked(removeFavorite)).toHaveBeenCalledWith('1');
    });
});