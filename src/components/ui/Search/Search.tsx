/**
 * Search — поиск фильмов по названию с debounce и выпадающим списком результатов.
 *
 * Особенности:
 * - Запрос к API отправляется через 300 мс после последнего ввода (debounce),
 *   чтобы не нагружать сервер на каждый символ.
 * - Дропдаун закрывается при клике вне компонента.
 * - При выборе фильма выполняется переход на его страницу и сброс состояния.
 * - Проп alwaysVisible используется в мобильном оверлее: крестик очистки виден всегда.
 */

import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { fetchMovies } from "@/api/movies";
import { Icon } from "../Icon/Icon";
import { Input } from "../Input/Input";
import { CloseButton } from "../CloseButton/CloseButton";
import type { Movie } from "@/types";
import { MovieMeta } from "@/components/movie/MovieMeta/MovieMeta";
import "./Search.css"

interface ISearchProps {
    /** Колбэк закрытия оверлея (например, модального окна поиска). */
    onClose?: () => void; 
    /** Если true — компонент используется в мобильном оверлее (крестик виден всегда). */
    alwaysVisible?: boolean;
}

export const Search = ({ onClose, alwaysVisible = false }: ISearchProps) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<Movie[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();
    
    // Debounce-запрос: таймер сбрасывается при каждом изменении query.
    useEffect(() => {
        // Пустой запрос не отправляем.
        if (!query.trim()) {
            return;
        }

        const timer = setTimeout(async () => {
            try {
                // count: 5 — компактная выдача для дропдауна.
                const movies = await fetchMovies({ title: query, count: 5 });
                setResults(movies);
                setIsOpen(true);
            } catch (error) {
                console.error('Ошибка поиска', error);
            }
        }, 300);

        // Очистка таймера при размонтировании или изменении query.
        return () => clearTimeout(timer);
    }, [query]);

    // Закрытие дропдауна при клике вне контейнера.
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if  (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setQuery(value);
        
        // Пустой запрос — очищаем результаты и прячем дропдаун.
        if (!value.trim()) {
            setResults([]);
            setIsOpen(false);
        }
    };

    const handleMovieClick = (moveId: number) => {
        setIsOpen(false);
        setQuery(''); // Сброс поля после перехода.
        navigate(`/movie/${moveId}`);
        onClose?.();
    };

    const handleClear = () => {
        setQuery('');
        setResults([]);
        setIsOpen(false);
        onClose?.();
    };

    // В мобильном оверлее крестик нужен всегда; на десктопе — только при вводе.
    const showClear = alwaysVisible || !!query;
    
    return (
        <div className="search" ref={containerRef}>
            <div className="search__input-wrapper">
                <Input 
                    type="text"
                    className="search__input"
                    placeholder="Поиск"
                    variant="dark"
                    icon={<Icon name="search" size={24} className="search__icon" />}
                    value={query}
                    onChange={handleInputChange} 
                    onFocus={() => {
                        // Показываем сохранённые результаты при возврате фокуса.
                        if (results.length > 0) setIsOpen(true);
                    }}   
                />
                {showClear && (
                    <CloseButton
                        onClick={() => alwaysVisible ? onClose?.() : handleClear()}
                        circleSize="none"
                        iconSize="small"
                        ariaLabel="Очистить поиск"
                        className="search__clear-btn"
                    />
                )}           
            </div>           

            {isOpen && results.length > 0 && (
                <ul className="search__results">
                    {results.map((movie) => (
                        <li
                            key={movie.id}
                            className="search__result-item"
                            onClick={() => handleMovieClick(movie.id)}
                        >
                            <img 
                                src={movie.posterUrl} 
                                alt={movie.title}
                                className="search__result-poster" 
                            />
                            <div className="search__result-info">                               
                                <MovieMeta 
                                    movie={movie}
                                    variant="small"
                                />
                                <p className="search__result-title">{movie.title}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            )}        
        </div>
    );
}