/**
 * Модалка для просмотра трейлера (YouTube).
 * Использует универсальный Modal и YouTube Iframe API для управления воспроизведением.
 *
 * Особенности:
 * - Плеер инициализируется при открытии модалки; если API YouTube ещё не загружено —
 *   подгружается скрипт, после чего создаётся плеер.
 * - Стандартные контролы YouTube скрыты — управление паузой/плеем реализовано своим кликом.
 * - При закрытии плеер уничтожается (destroy), чтобы не утекали ресурсы.
 */
import { useState, useRef, useEffect } from "react";
import { Modal } from "@/components/ui/Modal/Modal";
import { Icon } from "@/components/ui/Icon/Icon";
import { Loader } from "@/components/ui/Loader/Loader";
import { useMediaQuery } from '@/hooks/useMediaQuery';
import "./TrailerModal.css";

interface ITrailerModalProps {
    isOpen: boolean;
    onClose: () => void;
    /** ID видео на YouTube. */
    trailerYouTubeId: string;
    /** Название фильма (используется как title iframe для доступности). */
    title: string; 
}

export const TrailerModal = ({ 
    isOpen, 
    onClose, 
    trailerYouTubeId, 
    title, 
}: ITrailerModalProps) => {
    const [isPlaying, setIsPlaying] = useState(true);
    const [isHovered, setIsHovered] = useState(false);
    const [isPlayerReady, setIsPlayerReady] = useState(false); 
    /** Ссылка на плеер YouTube (типизированная, без any). */
    const playerRef = useRef<YT.Player | null>(null);
    /** Контейнер, в который вставляется iframe. */
    const containerRef = useRef<HTMLDivElement>(null); 
    
    // Инициализация плеера при открытии модалки.
    useEffect(() => {
        if (!isOpen) return;

        const initPlayer = () => {
            if (window.YT && window.YT.Player && containerRef.current) {
                playerRef.current = new window.YT.Player(containerRef.current, {
                    videoId: trailerYouTubeId,
                    playerVars: {
                        autoplay: 1,
                        controls: 0,
                        rel: 0,
                        modestbranding: 1,
                        iv_load_policy: 3,
                        disablekb: 1,
                        fs: 0,
                    },
                    events: {
                        // Когда плеер готов — запускаем видео.
                        onReady: (event) => {
                            event.target.playVideo();
                            setIsPlayerReady(true);
                        },
                        // Состояние 1 — играет, 2 — пауза.
                        onStateChange: (event) => {
                            setIsPlaying(event.data === 1);
                        },
                    },
                });
            }
        };

        // Если API уже загружено — инициализируем сразу, иначе подгружаем скрипт.
        if (window.YT && window.YT.Player) {
            initPlayer();
        } else {
            const script = document.createElement('script');
            script.src = 'https://www.youtube.com/iframe_api';
            script.async = true;
            script.onload = () => {
                window.onYouTubeIframeAPIReady = initPlayer;
            };
            document.body.appendChild(script);
        }

        // Очистка при закрытии: уничтожаем плеер, чтобы не утекали ресурсы.
        return () => {
            if (playerRef.current) {
                playerRef.current.destroy();
                playerRef.current = null;
            }
        };
    }, [isOpen, trailerYouTubeId]);

    const isMobile = useMediaQuery('(max-width: 768px)'); 

    const handleVideoClick = () => {
        if (!playerRef.current) return;
        if (isPlaying) {
            playerRef.current.pauseVideo();
        } else {
            playerRef.current.playVideo();
        }
    };

    const iconClassName = isPlaying ? 'trailer-modal__icon-pause' : 'trailer-modal__icon-play';

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            contentClassName="trailer"
            overlayClassName="dark"
            // На мобилке крестик нужен всегда, на десктопе — при паузе или наведении.
            showCloseButton={isMobile || !isPlaying || isHovered}
            onMouseEnter={() => setIsHovered(true)} 
            onMouseLeave={() => setIsHovered(false)} 
        >
            <div 
                className="trailer-modal__video-wrapper"
                onClick={handleVideoClick}
            >
                {/* Сюда YouTube вставляет iframe. */}
                <div ref={containerRef} className="trailer-modal__player" />

                {!isPlayerReady && <Loader size="medium" />}

                {(isMobile || isHovered) && (
                    <div className="trailer-modal__play-btn">
                        <Icon 
                            name={isPlaying ? 'pause' : 'play'}
                            className={iconClassName}
                        />
                    </div>
                )}               
            </div>
            {!isPlaying && (
                <div className="trailer-modal__title-wrap">
                    <h3 className="trailer-modal__title">{title}</h3> 
                </div>
            )}
        </Modal>
    );
}