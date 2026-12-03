/**
 * Модальное окно авторизации и регистрации.
 * 
 * Поддерживает три режима:
 * - 'login' — вход
 * - 'register' — регистрация
 * - 'success' — регистрация завершена (показ сообщения)
 * 
 * Валидация форм выполняется через Zod.
 * При успешном входе синхронизирует Redux (пользователь + избранное).
 */

import { useState, type SubmitEvent } from 'react';
import { Modal } from '@/components/ui/Modal/Modal';
import { Input } from '@/components/ui/Input/Input';
import { Button } from '@/components/ui/Button/Button';
import { Logo } from '@/components/ui/Logo/Logo';
import { Icon } from '@/components/ui/Icon/Icon';
import { loginSchema, registerSchema } from '@/utils/validation';
import { loginUser, registerUser, fetchProfile } from '@/api/auth';
import { useAppDispatch } from '@/store/hooks';
import { setUser } from '@/store/userSlice';
import { setFavorites } from '@/store/favoritesSlice';
import './AuthModal.css';

interface IAuthModalProps {
    isOpen: boolean;
    onClose: () => void;
}

type TMode = 'login' | 'register' | 'success';

export const AuthModal = ({ isOpen, onClose }: IAuthModalProps) => {
    const dispatch = useAppDispatch();

    // Режим работы модалки
    const [mode, setMode] = useState<TMode>('login');

    // Все поля формы в одном объекте (для удобства сброса и валидации)
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        name: '',
        surname: '',
    });

    // Ошибки валидации (ключ — имя поля, значение — текст ошибки)
    const [errors, setErrors] = useState<Record<string, string>>({});

    // Флаг отправки (блокирует кнопку во время запроса)
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Общая ошибка API (например, "Неверный email или пароль")
    const [apiError, setApiError] = useState<string | null>(null);

    /**
     * Обработчик изменения любого поля формы.
     * @param field - имя поля
     * @param value - новое значение
     */
    const handleChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    /**
     * Сброс всех полей формы и ошибок.
     */
    const resetForm = () => {
        setFormData({
            email: '',
            password: '',
            confirmPassword: '',
            name: '',
            surname: '',
        });
        setErrors({});
        setApiError(null);
    };

    /**
     * Переключение между режимами входа и регистрации.
     */
    const toggleMode = () => {
        setMode(mode === 'login' ? 'register' : 'login');
        resetForm();
    };

    /**
     * Возврат к форме входа из режима "регистрация завершена".
     */
    const handleBackToLogin = () => {
        setMode('login');
        resetForm();
    };

    /**
     * Отправка формы.
     * 1. Валидация через Zod
     * 2. Если ошибки — показываем их
     * 3. Если всё ок — отправляем запрос к API
     */
    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setApiError(null);

        // Выбираем схему валидации в зависимости от режима
        const schema = mode === 'login' ? loginSchema : registerSchema;
        const result = schema.safeParse(formData);

        // Если валидация не прошла — показываем ошибки
        if (!result.success) {
            const formattedErrors: Record<string, string> = {};
            result.error.issues.forEach((err) => {
                if (err.path[0]) {
                    formattedErrors[err.path[0] as string] = err.message;
                }
            });
            setErrors(formattedErrors);
            return;
        }

        // Валидация прошла — очищаем ошибки и отправляем запрос
        setErrors({});
        setIsSubmitting(true);

        try {
            if (mode === 'register') {
                // Регистрация
                await registerUser({
                    email: formData.email,
                    password: formData.password,
                    name: formData.name,
                    surname: formData.surname,
                });
                setMode('success');
            } else {
                // Вход
                await loginUser(formData.email, formData.password);
                const user = await fetchProfile();
                dispatch(setUser(user));
                dispatch(setFavorites(user.favorites));
                onClose();
            }
        } catch (error) {
            console.error('Ошибка API:', error);
            setApiError(
                mode === 'login'
                    ? 'Неверный email или пароль'
                    : 'Ошибка регистрации. Попробуйте позже.'
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            overlayClassName="light"
            contentClassName="auth"
        >
            <div className="auth-modal">
                <Logo variant="dark" />

                {/* Режим: регистрация завершена */}
                {mode === 'success' && (
                    <>
                        <h2 className="auth-modal__title">Регистрация завершена</h2>
                        <p className="auth-modal__text">
                            Используйте вашу электронную почту для входа
                        </p>
                        <Button
                            variant="primary"
                            className="auth-modal__submit"
                            onClick={handleBackToLogin}
                        >
                            Войти
                        </Button>
                    </>
                )}

                {/* Режимы: вход и регистрация */}
                {mode !== 'success' && (
                    <>
                        {mode === 'register' && (
                            <h2 className="auth-modal__title">Регистрация</h2>
                        )}

                        {apiError && (
                            <div className="auth-modal__api-error">{apiError}</div>
                        )}

                        <form
                            className="auth-modal__form"
                            onSubmit={handleSubmit}
                            noValidate
                        >
                            {/* Поля для регистрации (только в режиме register) */}
                            {mode === 'register' && (
                                <>
                                    <Input
                                        type="text"
                                        placeholder="Имя"
                                        variant="light"
                                        icon={<Icon name="person" className="auth-modal__icon auth-modal__icon--person"/>}
                                        value={formData.name}
                                        onChange={(e) => handleChange('name', e.target.value)}
                                        error={errors.name}
                                    />
                                    <Input
                                        type="text"
                                        placeholder="Фамилия"
                                        variant="light"
                                        icon={<Icon name="person" className="auth-modal__icon auth-modal__icon--person"/>}
                                        value={formData.surname}
                                        onChange={(e) => handleChange('surname', e.target.value)}
                                        error={errors.surname}
                                    />
                                </>
                            )}

                            {/* Email (общий) */}
                            <Input
                                type="email"
                                placeholder="Электронная почта"
                                variant="light"
                                icon={<Icon name="envelope" className="auth-modal__icon auth-modal__icon--envelope"/>}
                                value={formData.email}
                                onChange={(e) => handleChange('email', e.target.value)}
                                error={errors.email}
                            />

                            {/* Пароль (общий) */}
                            <Input
                                type="password"
                                placeholder="Пароль"
                                variant="light"
                                icon={<Icon name="key" className="auth-modal__icon auth-modal__icon--key"/>}
                                value={formData.password}
                                onChange={(e) => handleChange('password', e.target.value)}
                                error={errors.password}
                            />

                            {/* Подтверждение пароля (только для регистрации) */}
                            {mode === 'register' && (
                                <Input
                                    type="password"
                                    placeholder="Повторите пароль"
                                    variant="light"
                                    icon={<Icon name="key" className="auth-modal__icon auth-modal__icon--key"/>}
                                    value={formData.confirmPassword}
                                    onChange={(e) => handleChange('confirmPassword', e.target.value)}
                                    error={errors.confirmPassword}
                                />
                            )}

                            {/* Кнопка отправки */}
                            <Button
                                variant="primary"
                                type="submit"
                                className="auth-modal__submit"
                                disabled={isSubmitting}
                            >
                                {isSubmitting
                                    ? 'Загрузка...'
                                    : mode === 'login'
                                    ? 'Войти'
                                    : 'Создать аккаунт'}
                            </Button>
                        </form>

                        {/* Переключение режима */}
                        <Button
                            variant="transparent"
                            className="auth-modal__toggle"
                            onClick={toggleMode}
                        >
                            {mode === 'login' ? 'Регистрация' : 'У меня есть пароль'}
                        </Button>
                    </>
                )}
            </div>
        </Modal>
    );
};