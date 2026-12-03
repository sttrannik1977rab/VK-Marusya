/**
 * Настроенный экземпляр Axios для работы с API.
 * 
 * @remarks
 * Используется единый экземпляр для всего приложения, что позволяет:
 * - Централизованно задать baseURL
 * - Включить отправку cookie (withCredentials) для сессионной авторизации
 * - Избежать дублирования настроек в каждом запросе
 */

import axios from 'axios';

const axiosInstance = axios.create({
    /** Базовый URL API (из документации) */
    baseURL: 'https://cinemaguide.skillbox.cc',
    
    /** 
     * Разрешаем отправку cookie.
     * Критически важно для сессионной авторизации: сервер устанавливает cookie,
     * а браузер должен отправлять её с каждым последующим запросом.
     */
    withCredentials: true,
    
    /** Ожидаемый формат данных от сервера */
    headers: {
        'Content-Type': 'application/json',
    },
});

export default axiosInstance;