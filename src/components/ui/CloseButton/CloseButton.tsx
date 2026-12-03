/**
 * Кнопка закрытия (крестик).
 * 
 * Используется в модальных окнах и карточках избранного.
 * Поддерживает разные размеры круга и иконки.
 * 
 * Размеры:
 * - circleSize: 'small' (32px), 'medium' (40px), 'large' (48px), 'none' (без круга)
 * - iconSize: 'small' (13px) или 'large' (19px)
 */

import type { MouseEvent } from 'react';
import { Icon } from '../Icon/Icon';
import './CloseButton.css';

interface ICloseButtonProps {
    /** Размер круга (фона) */
    circleSize?: 'small' | 'medium' | 'large' | 'none';
    /** Размер иконки (крестика) */
    iconSize?: 'small' | 'large';
    /** Дополнительный CSS-класс */
    className?: string;
    /** Обработчик клика */
    onClick: (e: MouseEvent) => void;
    /** Aria-label для доступности (по умолчанию "Закрыть") */
    ariaLabel?: string;
}

export const CloseButton = ({
    onClick,
    className = '',
    circleSize = 'medium',
    iconSize = 'large',
    ariaLabel = 'Закрыть',
}: ICloseButtonProps) => {
    // Определяем размер иконки в пикселях (для передачи в Icon)
    const iconPixelSize = iconSize === 'small' ? 13 : 19;

    return (
        <button
            className={`close-button close-button--${circleSize} ${className}`}
            onClick={onClick}
            aria-label={ariaLabel}
            type="button"
        >
            <Icon name="close" size={iconPixelSize} />
        </button>
    );
};

