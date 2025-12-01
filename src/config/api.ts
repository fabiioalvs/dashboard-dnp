export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:6161';

export const API_ENDPOINTS = {
  dnp: (storePath: string) => `${API_BASE_URL}/dnp/${storePath}`,
};
