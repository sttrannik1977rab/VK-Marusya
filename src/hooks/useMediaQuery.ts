import { useState, useEffect } from 'react';

/**
 * Хук для отслеживания CSS-медиа-запроса.
 * Возвращает true, если запрос в данный момент совпадает, иначе false.
 *
 * @param query - CSS-медиа-запрос (например, '(max-width: 768px)').
 * @returns Текущее состояние совпадения с медиа-запросом.
 *
 * Особенности:
 * - Начальное состояние вычисляется синхронно при первом рендере
 *   (без «мигания» неверного значения до срабатывания эффекта).
 * - Подписка на 'change' корректно снимается при размонтировании
 *   и при изменении query (переподписка).
 */
export const useMediaQuery = (query: string): boolean => {
    const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

    useEffect(() => {
        const mediaQuery = window.matchMedia(query);

        const handleChange = () => setMatches(mediaQuery.matches);

        mediaQuery.addEventListener('change', handleChange);

        return () => mediaQuery.removeEventListener('change', handleChange);
    }, [query]);

    return matches;
};