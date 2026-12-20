const STORAGE_KEY = "dulce-rincon:abiertas";

export const loadAbiertas = (fallback) => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) {
    return fallback;
  }
  try {
    return JSON.parse(saved);
  } catch {
    return fallback;
  }
};

export const saveAbiertas = (abiertas) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(abiertas));
};
