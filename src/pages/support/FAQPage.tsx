import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../../api';
import { useSettings } from '../../contexts/SettingsContext';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  toggleOpen: () => void;
  index: number;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, toggleOpen, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="border-b border-gray-200 last:border-0"
    >
      <button
        className="w-full py-5 flex justify-between items-center focus:outline-none group"
        onClick={toggleOpen}
        aria-expanded={isOpen}
      >
        <h3 className="text-lg font-medium text-gray-900 text-left group-hover:text-gold-600 transition-colors duration-200">
          {question}
        </h3>
        {isOpen ? (
          <ChevronUpIcon className="h-5 w-5 text-gold-600 transform transition-transform duration-200" />
        ) : (
          <ChevronDownIcon className="h-5 w-5 text-gold-500 group-hover:text-gold-600 transition-colors duration-200" />
        )}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pb-5 pr-12">
              <p className="text-gray-600">{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQPage: React.FC = () => {
  const { language } = useLanguage();
  const { settings } = useSettings();
  const isRTL = language.code === 'ar';
  const [openFAQ, setOpenFAQ] = useState<{ section: number; question: number } | null>(null);
  const [faqSections, setFaqSections] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchFAQ = async () => {
      if (!settings) return;
      setLoading(true);
      setError(null);
      try {
        const filePath = isRTL ? settings.faq.ar : settings.faq.en;
        const res = await api.get(`/api/file`, {
          params: { path: filePath },
        });
        setFaqSections(res.data);
      } catch (err: any) {
        setError(isRTL ? 'حدث خطأ أثناء تحميل الأسئلة الشائعة.' : 'Failed to load FAQ data.');
        setFaqSections([]);
      } finally {
        setLoading(false);
      }
    };
    fetchFAQ();
  }, [isRTL, settings]);

  const toggleFAQ = (sectionIdx: number, questionIdx: number) => {
    if (openFAQ && openFAQ.section === sectionIdx && openFAQ.question === questionIdx) {
      setOpenFAQ(null);
    } else {
      setOpenFAQ({ section: sectionIdx, question: questionIdx });
    }
  };

  const filteredSections = faqSections.map(section => ({
    ...section,
    items: section.items.filter((item: { q: string; a: string; }) => 
      item.q.toLowerCase().includes(searchTerm.toLowerCase()) || 
      item.a.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(section => section.items.length > 0);

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-navy-900 to-navy-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            {isRTL ? 'الأسئلة المتكررة' : 'Frequently Asked Questions'}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-gray-200 max-w-3xl mx-auto"
          >
            {isRTL
              ? 'إجابات على الأسئلة الشائعة حول منصة رياده والاستثمار المتوافق مع الشريعة'
              : 'Answers to common questions about Riyada platform and Sharia-compliant investing'}
          </motion.p>
        </div>
      </div>

      {/* Search Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-8"
      >
        <div className="relative">
          <input
            type="text"
            placeholder={isRTL ? 'ابحث في الأسئلة...' : 'Search questions...'}
            className="w-full py-4 px-6 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-gold-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <svg
            className="absolute right-3 top-4 h-5 w-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </motion.div>

      {/* FAQ Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white rounded-xl shadow-lg overflow-hidden"
        >
          <div className="px-6 py-8">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gold-500 mb-4"></div>
                <p className="text-gray-500">
                  {isRTL ? 'جاري التحميل...' : 'Loading...'}
                </p>
              </div>
            ) : error ? (
              <div className="text-center py-12 text-red-500">{error}</div>
            ) : filteredSections.length === 0 ? (
              <div className="text-center py-12">
                <svg
                  className="mx-auto h-12 w-12 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <h3 className="mt-2 text-lg font-medium text-gray-900">
                  {isRTL ? 'لا توجد نتائج' : 'No results found'}
                </h3>
                <p className="mt-1 text-gray-500">
                  {isRTL 
                    ? 'لا توجد أسئلة تطابق بحثك. حاول استخدام مصطلحات مختلفة.'
                    : "We couldn't find any questions matching your search. Try different keywords."}
                </p>
              </div>
            ) : (
              filteredSections.map((section: any, sectionIdx: number) => (
                <div key={sectionIdx} className="mb-8 last:mb-0">
                  <h2 className="text-2xl font-semibold mb-6 text-navy-900 border-b pb-2 border-gray-100">
                    {section.header}
                  </h2>
                  {section.items.map((item: any, questionIdx: number) => (
                    <FAQItem
                      key={questionIdx}
                      question={item.q}
                      answer={item.a}
                      isOpen={!!(openFAQ && openFAQ.section === sectionIdx && openFAQ.question === questionIdx)}
                      toggleOpen={() => toggleFAQ(sectionIdx, questionIdx)}
                      index={questionIdx}
                    />
                  ))}
                </div>
              ))
            )}
          </div>
        </motion.div>

        {/* Contact Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 text-center bg-gradient-to-r from-navy-50 to-gray-50 rounded-xl p-8 shadow-inner"
        >
          <svg
            className="mx-auto h-12 w-12 text-gold-500 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
            />
          </svg>
          <h2 className="text-2xl font-semibold mb-4 text-navy-900">
            {isRTL ? 'لم تجد ما تبحث عنه؟' : "Didn't find what you're looking for?"}
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            {isRTL
              ? 'فريقنا جاهز للإجابة على جميع استفساراتك. لا تتردد في التواصل معنا وسنكون سعداء بمساعدتك.'
              : 'Our team is ready to answer all your inquiries. Feel free to contact us and we\'ll be happy to help.'}
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold py-3 px-8 rounded-lg transition duration-300 shadow-md hover:shadow-lg"
          >
            {isRTL ? 'تواصل معنا' : 'Contact Us'}
            <svg
              className={`ml-2 h-4 w-4 ${isRTL ? 'transform rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default FAQPage;