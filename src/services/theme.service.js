import { COOKIE_KEYS } from "../config/constants.js";

const MAX_AGE = 60 * 60 * 24 * 365; // 1 year

export function getTheme() {
    const match = document.cookie
        .split('; ')
        .find((row) => row.startsWith(`${COOKIE_KEYS.theme}=`));

    return match ? match.split('=')[1] : 'light';
}

export function setTheme(theme) {
    const value = theme === 'dark' ? 'dark' : 'light';
    document.cookie = `${COOKIE_KEYS.theme}=${value}; path=/; max-age=${MAX_AGE}`;
    document.documentElement.dataset.theme = value;
    return value;
}

export function toggleTheme() {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    return setTheme(next);
}
