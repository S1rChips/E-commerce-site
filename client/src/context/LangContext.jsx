import { createContext, useState, useEffect, useContext } from 'react';
import api from '../hooks/useApi';
import fa from '../i18n/fa.json';
import en from '../i18n/en.json';

const translations = { fa, en };

export const LangContext = createContext();

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'fa');

  useEffect(() => {
    api.get('/settings').then(res => {
      if (res.data?.defaultLanguage) {
        setLang(res.data.defaultLanguage);
        localStorage.setItem('lang', res.data.defaultLanguage);
      }
    }).catch(() => {});
  }, []);

  const t = (key) => translations[lang]?.[key] || key;

  const changeLang = (l) => {
    setLang(l);
    localStorage.setItem('lang', l);
    document.documentElement.dir = l === 'fa' ? 'rtl' : 'ltr';
  };

  useEffect(() => {
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, t, changeLang }}>
      {children}
    </LangContext.Provider>
  );
};