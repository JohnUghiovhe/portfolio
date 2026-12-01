import { useEffect, useState } from 'react';

const STORAGE_KEY = 'theme-mode';

export default function useDarkMode() {
  const [darkModeEnabled, setDarkModeEnabled] = useState(true);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem(STORAGE_KEY);
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    const shouldUseDark = storedTheme ? storedTheme === 'dark' : prefersDark ?? true;

    document.documentElement.classList.toggle('dark', shouldUseDark);
    setDarkModeEnabled(shouldUseDark);
  }, []);

  const toggleMode = () => {
    const nextIsDark = !darkModeEnabled;
    document.documentElement.classList.toggle('dark', nextIsDark);
    window.localStorage.setItem(STORAGE_KEY, nextIsDark ? 'dark' : 'light');
    setDarkModeEnabled(nextIsDark);
  };

  return { darkModeEnabled, toggleMode };
}
