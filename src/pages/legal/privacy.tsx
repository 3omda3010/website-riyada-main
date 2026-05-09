import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import Markdown from 'react-markdown'
import api from '../../api';
import { useSettings } from '../../contexts/SettingsContext';

const PrivacyPolicyPage: React.FC = () => {
  const { language } = useLanguage();
  const [markdown, setMarkdown] = useState('');
  const { settings } = useSettings();

  useEffect(() => {
    const fetchPrivacy = async () => {
      if (!settings) return;
      try {
        const filePath = language.code === 'ar' ? settings.privacyPolicy.ar : settings.privacyPolicy.en;
        const res = await api.get(`/api/file/assets`, {
          params: { path: filePath },
        });
        setMarkdown(res.data);
      } catch (err) {
        setMarkdown('# Error loading privacy policy');
      }
    };
    fetchPrivacy();
  }, [language.code, settings]);

  return (
    <section className="py-16 bg-navy-50 text-navy-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className='prose max-w-none'>
          <Markdown>{markdown}</Markdown>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicyPage;