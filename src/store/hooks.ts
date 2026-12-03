import { type TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./index";

/**
 * Типизированные хуки Redux.
 *
 * Нужны, чтобы TypeScript знал структуру state и тип dispatch
 * без ручного указания типов в каждом компоненте.
 */
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

