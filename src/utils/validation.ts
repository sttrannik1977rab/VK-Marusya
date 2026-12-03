import { z } from "zod";

/**
 * Zod-схемы для форм авторизации и регистрации.
 * Типы форм выводятся из схем через z.infer — единый источник правды
 * (валидация и TypeScript-типы не расходятся).
 */

/** Схема входа: email + пароль. */
export const loginSchema = z.object({
    email: z.string().min(1, 'Введите email').email('Некорректный email'),
    password: z.string().min(6, 'Пароль должен содержать не меньше 6 символов'),   
});

/** Схема регистрации: email, пароль, подтверждение, имя, фамилия. */
export const registerSchema = z.object({
    email: z.string().min(1, 'Введите email').email('Некорректный email'),
    password: z.string().min(6, 'Пароль должен содержать не меньше 6 символов'),
    confirmPassword: z.string().min(1, 'Подтвердите пароль'),
    name: z.string().min(1, 'Введите имя'),
    surname: z.string().min(1, 'Введите фамилию'),
}).refine((data) => data.password === data.confirmPassword, {
    // Ошибка привязывается к confirmPassword, а не к форме целиком.
    message: 'Пароли не совпадают',
    path: ['confirmPassword'],
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;