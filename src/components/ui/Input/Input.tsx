/**
 * Поле ввода (Input).
 * 
 * Поддерживает:
 * - Две темы: dark (по умолчанию) и light
 * - Иконку слева (пропс icon)
 * - Состояние ошибки (красная рамка + текст под полем)
 * 
 * Все стандартные атрибуты input (placeholder, value, onChange, type) передаются через ...rest.
 */

import type { ReactNode, InputHTMLAttributes } from 'react';
import './Input.css';

interface IInputProps extends InputHTMLAttributes<HTMLInputElement> {
    /** Текст ошибки (если передан — поле подсвечивается красным) */
    error?: string;
    /** Вариант оформления: для темного фона (dark) или светлого (light) */
    variant: 'dark' | 'light';
    /** Иконка слева (React-элемент, например, <Icon name="search" />) */
    icon?: ReactNode;
    /** Обработчик клика по правой иконке (если есть) */
    onRightIconClick?: () => void;
}

export const Input = ({
    error,
    variant = 'dark',
    icon,
    className = '',
    ...rest
}: IInputProps) => {
    // Формируем строку классов для оболочки (блока input)
    const inputClasses = [
        'input',
        `input--${variant}`,
        error ? 'input--error' : '',
        icon ? 'input--with-icon' : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <div className="input-wrapper">
            {/* Визуальная оболочка (блок input) */}
            <div className={inputClasses}>
                {/* Иконка слева */}
                {icon && <span className="input__icon">{icon}</span>}

                {/* Сам тег input */}
                <input className="input__field" {...rest} />
            </div>

            {/* Текст ошибки (под полем) */}
            {error && <span className="input__error-text">{error}</span>}
        </div>
    );
};