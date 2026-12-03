/**
 * Индикатор загрузки (спиннер).
 * 
 * Используется для отображения состояния загрузки данных.
 * Поддерживает три размера: small, medium, large.
 * Цвет спиннера можно переопределить через пропс color.
 */

import './Loader.css';

interface ILoaderProps {
    /** Размер спиннера */
    size?: 'small' | 'medium' | 'large';
    /** Цвет спиннера (по умолчанию — белый) */
    color?: string;
    /** Дополнительный CSS-класс */
    className?: string;
}

export const Loader = ({
    size = 'medium',
    color = 'var(--color-text-white)',
    className = '',
}: ILoaderProps) => {
    return (
        <div className={`loader loader--${size} ${className}`}>
            <div
                className="loader__spinner"
                style={{ borderTopColor: color }}
            />
        </div>
    );
};