import { createContext, useContext, useEffect, useState } from 'react';

const PreferencesContext = createContext(null);
const STORAGE_KEY = 'skycast-preferences';

function readPreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return { unit: saved.unit === 'fahrenheit' ? 'fahrenheit' : 'celsius', theme: saved.theme === 'light' ? 'light' : 'dark' };
  } catch {
    return { unit: 'celsius', theme: 'dark' };
  }
}

export function PreferencesProvider({ children }) {
  const [preferences, setPreferences] = useState(readPreferences);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    document.documentElement.dataset.theme = preferences.theme;
  }, [preferences]);
  const updatePreference = (key, value) => setPreferences(current => ({ ...current, [key]: value }));
  return <PreferencesContext.Provider value={{ ...preferences, updatePreference }}>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
  const value = useContext(PreferencesContext);
  if (!value) throw new Error('usePreferences must be used within PreferencesProvider');
  return value;
}
