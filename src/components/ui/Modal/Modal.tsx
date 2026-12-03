/**
 * Универсальное модальное окно.
 * 
 * Управляет:
 * - Оверлеем (закрытие по клику вне модалки)
 * - Закрытием по клавише Escape
 * - Блокировкой скролла страницы
 * - Отображением крестика (с адаптивными размерами)
 * 
 * Используется для авторизации, трейлера и других модалок.
 */

import { type ReactNode, useEffect } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { CloseButton } from '../CloseButton/CloseButton';
import './Modal.css';

interface IModalProps {
    /** Открыта ли модалка */
    isOpen: boolean;
    /** Функция закрытия */
    onClose: () => void;
    /** Содержимое модалки */
    children: ReactNode;
    /** Дополнительный класс для оверлея (цвет/прозрачность) */
    overlayClassName?: string;
    /** Дополнительный класс для контента (фон, паддинги, скругления) */
    contentClassName?: string;
    /** Показывать ли крестик (по умолчанию true) */
    showCloseButton?: boolean;
    /** Обработчик наведения (для управления крестиком) */
    onMouseEnter?: () => void;
    /** Обработчик ухода курсора */
    onMouseLeave?: () => void;
}

export const Modal = ({
    isOpen,
    onClose,
    children,
    overlayClassName = '',
    contentClassName = '',
    showCloseButton = true,
    onMouseEnter,
    onMouseLeave,
}: IModalProps) => {
    // Определяем мобилку для адаптивных размеров крестика
    const isMobile = useMediaQuery('(max-width: 768px)');

    // ЭФФЕКТ: Закрытие по клавише Escape
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    // ЭФФЕКТ: Блокировка скролла страницы
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    // Если модалка закрыта — не рендерим
    if (!isOpen) return null;

    // Формируем класс для контента (только если передан contentClassName)
    const modalClass = `modal ${contentClassName ? `modal--${contentClassName}` : ''}`;

    return (
        <div
            className={`modal-overlay modal-overlay--${overlayClassName}`}
            onClick={onClose}
        >
            <div
                className="modal__wrapper"
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
            >
                {showCloseButton && (
                    <div
                        className={`modal__close-wrapper ${
                            contentClassName === 'auth'
                                ? 'modal__close-wrapper--auth'
                                : 'modal__close-wrapper--trailer'
                        }`}
                    >
                        <CloseButton
                            onClick={onClose}
                            circleSize={
                                contentClassName === 'auth'
                                    ? isMobile ? 'none' : 'large'
                                    : isMobile ? 'small' : 'large'
                            }
                            iconSize={
                                contentClassName === 'auth'
                                    ? 'large'
                                    : isMobile ? 'small' : 'large'
                            }
                        />
                    </div>
                )}

                <div
                    className={modalClass}
                    onClick={(e) => e.stopPropagation()}
                >
                    {children}
                </div>
            </div>
        </div>
    );
};