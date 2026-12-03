/**
 * Словарь для перевода названий жанров с английского на русский.
 * Используется в GenresPage и GenrePage.
 */

export const genreTranslations: Record<string, string> = {
    drama: 'Драма',
    comedy: 'Комедия',
    action: 'Боевик',
    detective: 'Детектив',
    mystery: 'Детектив', // В API mystery, в макете — Детектив
    family: 'Семейное',
    history: 'Историческое',
    thriller: 'Триллер',
    scifi: 'Фантастика',
    adventure: 'Приключения',
    horror: 'Ужасы',
    fantasy: 'Фэнтези',
    romance: 'Романтика',
    music: 'Музыка',
    crime: 'Криминал',
    documentary: 'Документальное',
    animation: 'Анимация',
    war: 'Военное',
    western: 'Вестерн',
    'tv-movie': 'ТВ-фильм',
    'stand-up': 'Стендап',
};