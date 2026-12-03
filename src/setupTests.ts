import '@testing-library/jest-dom'; // Матчеры вроде toBeInTheDocument.

/**
 * Полифилл window.matchMedia для jsdom.
 * В тестовом окружении matchMedia отсутствует — useMediaQuery без него падает.
 * Заглушка возвращает matches: false (десктопный вариант по умолчанию).
 */
window.matchMedia = ((query: string) => ({
    matches: false,
    media: query,
    addEventListener() {},
    removeEventListener() {},
})) as unknown as typeof window.matchMedia;