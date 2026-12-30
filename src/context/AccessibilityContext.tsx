import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type A11yFontSize = 'normal' | 'lg' | 'xl';
export type A11yTheme = 'default' | 'bw' | 'wb' | 'blue';

interface AccessibilityState {
  enabled: boolean;
  fontSize: A11yFontSize;
  theme: A11yTheme;
  showImages: boolean;
}

interface AccessibilityContextValue extends AccessibilityState {
  toggleEnabled: () => void;
  setEnabled: (val: boolean) => void;
  setFontSize: (size: A11yFontSize) => void;
  setTheme: (theme: A11yTheme) => void;
  setShowImages: (show: boolean) => void;
  reset: () => void;
}

const STORAGE_KEY = 'mokb_a11y_settings_v1';

const defaultState: AccessibilityState = {
  enabled: false,
  fontSize: 'lg',
  theme: 'bw',
  showImages: true,
};

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AccessibilityState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...defaultState, ...JSON.parse(raw) };
      }
    } catch {
      // ignore storage errors
    }
    return defaultState;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (state.enabled) {
      root.setAttribute('data-a11y-enabled', 'true');
      root.setAttribute('data-a11y-size', state.fontSize);
      root.setAttribute('data-a11y-theme', state.theme);
      root.setAttribute('data-a11y-images', state.showImages ? 'on' : 'off');
    } else {
      root.removeAttribute('data-a11y-enabled');
      root.removeAttribute('data-a11y-size');
      root.removeAttribute('data-a11y-theme');
      root.removeAttribute('data-a11y-images');
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  const value: AccessibilityContextValue = {
    ...state,
    toggleEnabled: () =>
      setState((prev) => ({
        ...prev,
        enabled: !prev.enabled,
      })),
    setEnabled: (enabled) => setState((prev) => ({ ...prev, enabled })),
    setFontSize: (fontSize) => setState((prev) => ({ ...prev, fontSize })),
    setTheme: (theme) => setState((prev) => ({ ...prev, theme })),
    setShowImages: (showImages) => setState((prev) => ({ ...prev, showImages })),
    reset: () => setState({ ...defaultState, enabled: false }),
  };

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error('useAccessibility must be used inside AccessibilityProvider');
  }
  return ctx;
}
