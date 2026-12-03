/**
 * Универсальная иконка из SVG-спрайта.
 * 
 * Использует спрайт из `/public/sprite.svg`.
 * Если передан size — задает квадратные размеры (width/height).
 * Если size не передан — размеры задаются через CSS (для неквадратных иконок).
 * 
 * @example
 * // Квадратная иконка (20x20)
 * <Icon name="heart" size={20} />
 * 
 * // Неквадратная иконка (размер в CSS)
 * <Icon name="heart" className="my-icon" />
 */

interface IIconProps {
    /** Имя иконки в спрайте (например, 'search', 'heart', 'close') */
    name: string;
    /** Размер для квадратных иконок (если не передан — размер в CSS) */
    size?: number;
    /** Дополнительный CSS-класс (для неквадратных иконок) */
    className?: string;
}

export const Icon = ({ name, size, className = '' }: IIconProps) => {
    return (
        <svg
            // Если size передан — используем его, иначе — CSS
            {...(size ? { width: size, height: size } : {})}
            className={`icon ${className}`}
            aria-hidden="true"
        >
            {/* Ссылаемся на спрайт в папке public */}
            <use href={`/sprite.svg#icon-${name}`} />
        </svg>
    );
};