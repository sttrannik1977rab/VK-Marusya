/**
 * Тесты для компонента AuthModal.
 * 
 * Проверяют:
 * - Переключение между режимами входа и регистрации
 * - Валидацию пустых полей (форма не отправляется, поля подсвечиваются)
 */

import '@testing-library/jest-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AuthModal } from './AuthModal';
import * as authApi from '@/api/auth';

// Мокаем API (чтобы не делать реальных запросов)
vi.mock('@/api/auth', () => ({
    loginUser: vi.fn(),
    registerUser: vi.fn(),
    fetchProfile: vi.fn(),
}));

// Мокаем Redux-хуки
vi.mock('@/store/hooks', () => ({
    useAppDispatch: () => vi.fn(),
    useAppSelector: vi.fn(),
}));

describe('AuthModal', () => {
    beforeEach(() => {
        vi.clearAllMocks(); // Очищаем моки перед каждым тестом
    });

    it('должен переключаться между входом и регистрацией', async () => {
        render(<AuthModal isOpen={true} onClose={vi.fn()} />);
        
        // По умолчанию открыт режим "Вход"
        expect(screen.getByRole('button', { name: /войти/i })).toBeInTheDocument();
        
        // Кликаем на кнопку "Регистрация"
        const registerButton = screen.getByRole('button', { name: /регистрация/i });
        await userEvent.click(registerButton);
        
        // Проверяем, что заголовок изменился
        expect(screen.getByRole('heading', { name: /регистрация/i })).toBeInTheDocument();
    });

    it('должен показывать ошибку, если поля пустые', async () => {
        render(<AuthModal isOpen={true} onClose={vi.fn()} />);
        
        const submitButton = screen.getByRole('button', { name: /войти/i });
        await userEvent.click(submitButton);
        
        // API не должен вызываться (форма не отправлена)
        expect(authApi.loginUser).not.toHaveBeenCalled();
        
        // Поля должны быть подсвечены красным
        const inputs = screen.getAllByRole('textbox');
        expect(inputs[0].closest('.input')).toHaveClass('input--error');
    });

    it('должен вызывать API при успешной валидации', async () => {
        render(<AuthModal isOpen={true} onClose={vi.fn()} />);
        
        // Заполняем поля валидными данными
        await userEvent.type(screen.getByPlaceholderText(/электронная почта/i), 'test@test.com');
        await userEvent.type(screen.getByPlaceholderText(/пароль/i), '123456');
        
        const submitButton = screen.getByRole('button', { name: /войти/i });
        await userEvent.click(submitButton);
        
        // API должен быть вызван с правильными данными
        expect(authApi.loginUser).toHaveBeenCalledWith('test@test.com', '123456');
    });
});