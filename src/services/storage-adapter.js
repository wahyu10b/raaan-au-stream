
const PREFIX = 'raaan_au_';

export const localStorageAdapter = {
  get(name, fallback = null) {
    try {
      const raw = localStorage.getItem(PREFIX + name);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  },
  set(name, value) {
    localStorage.setItem(PREFIX + name, JSON.stringify(value));
    return value;
  },
  remove(name) {
    localStorage.removeItem(PREFIX + name);
  }
};

export const supabaseAdapterPlaceholder = {
  enabled: false,
  async get() {
    throw new Error('Supabase adapter belum diaktifkan. Siapkan schema + RLS dulu.');
  },
  async set() {
    throw new Error('Supabase adapter belum diaktifkan. Siapkan schema + RLS dulu.');
  },
  async remove() {
    throw new Error('Supabase adapter belum diaktifkan. Siapkan schema + RLS dulu.');
  }
};

export const activeStorageAdapter = localStorageAdapter;
