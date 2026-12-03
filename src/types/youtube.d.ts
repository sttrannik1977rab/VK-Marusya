/**
 * Типы для YouTube Iframe API.
 * Официальных типов для window.YT нет, поэтому описываем только то,
 * что реально используется в TrailerModal (плеер, опции, события).
 */
declare namespace YT {
    class Player {
        constructor(element: HTMLElement | string, options: PlayerOptions);
        playVideo(): void;
        pauseVideo(): void;
        destroy(): void;
    }

    interface PlayerOptions {
        videoId: string;
        playerVars?: {
            autoplay?: number;
            controls?: number;
            rel?: number;
            showinfo?: number;
            modestbranding?: number;
            fs?: number;
            iv_load_policy?: number;
            disablekb: number;
        };
        events?: {
            onReady?: (event: { target: Player }) => void;
            onStateChange?: (event: { data: number }) => void;
        };
    }
}

interface Window {
    onYouTubeIframeAPIReady: () => void;
    YT: typeof YT;
}