/**
 * Универсальная кнопка.
 * 
 * Поддерживает варианты:
 * - primary — основная (синяя)
 * - secondary — второстепенная (темно-серая)
 * - transparent — прозрачная (текстовая)
 * - icon — овальная для иконок (без текста)
 * 
 * Может содержать иконку слева (пропс icon) и текст (children).
 * Все стандартные атрибуты кнопки (onClick, disabled, type) передаются через ...rest.
 */

import type { ReactNode, ButtonHTMLAttributes } from 'react';
import './Button.css';

interface IButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    /** Текст на кнопке (опционально, может быть только иконка) */
    children?: ReactNode;
    /** Вариант оформления кнопки */
    variant?: 'primary' | 'secondary' | 'transparent' | 'icon';
    /** Иконка слева (React-элемент, например, <Icon name="heart" />) */
    icon?: ReactNode;
}

export const Button = ({
    children,
    variant,
    className = '',
    icon,
    ...rest
}: IButtonProps) => {
    // Формируем строку классов: базовый + вариант + кастомные
    const buttonClasses = ['button', `button--${variant}`, className]
        .filter(Boolean)
        .join(' ');

    return (
        <button className={buttonClasses} {...rest}>
            {icon}
            {children}
        </button>
    );
};
