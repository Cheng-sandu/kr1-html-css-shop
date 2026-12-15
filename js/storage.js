const Storage = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      console.warn('Ошибка чтения localStorage:', e);
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('Ошибка записи localStorage:', e);
    }
  },
  remove(key) {
    try { localStorage.removeItem(key); } catch (e) {}
  }
};