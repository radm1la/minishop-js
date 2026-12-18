export function setToStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}


export function getFromStorage(key, fallback = null) {
    try {
        const raw = localStorage.getItem(key);
        if (raw === null) return fallback;
        return JSON.parse(raw);
    } catch {
        return fallback;
    }
}