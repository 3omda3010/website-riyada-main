import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import api from '../api';

interface Settings {
  social: {
    twitter: string;
    linkedin: string;
    facebook: string;
    instagram: string;
  };
  about: {
    email: string;
    phone: string;
    address: string;
  };
  privacyPolicy: {
    ar: string;
    en: string;
  };
  termsOfService: {
    ar: string;
    en: string;
  };
  faq: {
    ar: string;
    en: string;
  };
}

interface SettingsContextType {
  settings: Settings | null;
  loading: boolean;
  error: string | null;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};

interface SettingsProviderProps {
  children: ReactNode;
}

export const SettingsProvider: React.FC<SettingsProviderProps> = ({ children }) => {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await api.get('api/settings');
        setSettings(response.data);
      } catch (err) {
        setError('Failed to load settings');
        console.error('Failed to fetch settings:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, loading, error }}>
      {children}
    </SettingsContext.Provider>
  );
};