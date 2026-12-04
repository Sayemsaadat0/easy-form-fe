import { useSyncExternalStore } from 'react';

const KEY = 'ef-sidebar-open';
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener('storage', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

const getSnapshot = () => localStorage.getItem(KEY) !== '0';
const getServerSnapshot = () => true;

/** Sidebar open state, persisted in localStorage and in sync across tabs. */
export function useSidebarOpen() {
  const open = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const setOpen = (next: boolean) => {
    localStorage.setItem(KEY, next ? '1' : '0');
    listeners.forEach((listener) => listener());
  };
  return [open, setOpen] as const;
}
