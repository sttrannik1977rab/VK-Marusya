/**
 * Подвал сайта (footer).
 * 
 * Содержит ссылки на социальные сети проекта.
 * Все ссылки открываются в новой вкладке (target="_blank") с защитой от
 * уязвимости window.opener (rel="noopener noreferrer").
 */

import { Icon } from '@/components/ui/Icon/Icon';
import './Footer.css';

export const Footer = () => {
    return (
        <footer className="footer">
            <ul className="footer__socials">
                <li className="footer__social-item">
                    <a
                        href="https://vk.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer__social-link"
                        aria-label="ВКонтакте"
                    >
                        <Icon name="vk" className="footer__social-icon--vk" />
                    </a>
                </li>
                <li className="footer__social-item">
                    <a
                        href="https://youtube.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer__social-link"
                        aria-label="YouTube"
                    >
                        <Icon name="youtube" className="footer__social-icon--youtube" />
                    </a>
                </li>
                <li className="footer__social-item">
                    <a
                        href="https://ok.ru"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer__social-link"
                        aria-label="Одноклассники"
                    >
                        <Icon name="ok" className="footer__social-icon--ok" />
                    </a>
                </li>
                <li className="footer__social-item">
                    <a
                        href="https://t.me"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer__social-link"
                        aria-label="Telegram"
                    >
                        <Icon name="telegram" className="footer__social-icon--telegram" />
                    </a>
                </li>
            </ul>
        </footer>
    );
};