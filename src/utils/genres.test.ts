import { describe, it, expect } from 'vitest';
import { genreTranslations } from './genreTranslations';

/**
 * Тесты словаря переводов жанров.
 * Проверяют корректный перевод известных жанров и отсутствие значения для неизвестного ключа.
 */
describe('genreTranslation', () => {
    it('должен переводить "drama" на "Драма"', () => {
        expect(genreTranslations['drama']).toBe('Драма');
    });
    it('должен переводить "comedy" на "Комедия"', () => {
        expect(genreTranslations['comedy']).toBe('Комедия');
    });
    it('должен возвращать undefined для неизвестного жанра', () => {
        expect(genreTranslations['unknown']).toBeUndefined();
    });
});