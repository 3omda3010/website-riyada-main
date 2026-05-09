import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  BriefcaseIcon,
  CheckIcon,
  UserGroupIcon,
  RocketLaunchIcon,
  HeartIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';
import api from '../../api';

const CareersPage: React.FC = () => {
  const { language } = useLanguage();
  const isRTL = language.code === 'ar';

  // State for open positions
  const [openPositions, setOpenPositions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch careers from API
  useEffect(() => {
    setLoading(true);
    setError(null);
    api.get(`api/career`)
      .then(res => {
        setOpenPositions(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError(language.code === 'ar' ? 'حدث خطأ أثناء تحميل الوظائف.' : 'Failed to load careers.');
        setLoading(false);
      });
  }, [language.code]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const
      }
    }
  };

  const benefits = [
    {
      icon: UserGroupIcon,
      title: language.code === 'ar' ? 'فريق متنوع' : 'Diverse Team',
      description: language.code === 'ar'
        ? 'انضم إلى فريق متنوع من المتخصصين الموهوبين'
        : 'Join a diverse team of talented professionals'
    },
    {
      icon: RocketLaunchIcon,
      title: language.code === 'ar' ? 'فرص النمو' : 'Growth Opportunities',
      description: language.code === 'ar'
        ? 'تطوير مهاراتك وتنمية مسارك المهني'
        : 'Develop your skills and grow your career path'
    },
    {
      icon: HeartIcon,
      title: language.code === 'ar' ? 'التوازن بين العمل والحياة' : 'Work-Life Balance',
      description: language.code === 'ar'
        ? 'نحن نقدر صحتك ورفاهيتك'
        : 'We value your health and well-being'
    }
  ];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-gradient-to-b from-navy-50 to-white py-20"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-navy-900 mb-6">
            {language.code === 'ar' ? 'انضم إلى فريقنا' : 'Join Our Team'}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {language.code === 'ar'
              ? 'ساهم في تشكيل مستقبل الاستثمار العقاري الإسلامي'
              : 'Help shape the future of Islamic real estate investment'}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-500 to-gold-300 mx-auto rounded-full mt-6"></div>
        </motion.div>

        {/* Why Join Us */}
        <motion.div
          className="bg-white rounded-2xl shadow-2xl p-8 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-3xl font-bold text-navy-900 mb-8 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            {language.code === 'ar' ? 'لماذا تنضم إلينا؟' : 'Why Join Us?'}
          </motion.h2>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center hover:-translate-y-2 transition-transform"
              >
                <div className="bg-gradient-to-br from-navy-100 to-navy-50 rounded-full p-4 w-20 h-20 flex items-center justify-center mx-auto mb-4 hover:from-gold-100 hover:to-gold-50 transition-all">
                  <benefit.icon className="h-10 w-10 text-navy-600 hover:text-gold-600 transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-navy-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="mt-8 bg-gradient-to-r from-navy-50 to-navy-100 rounded-xl p-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-navy-900 mb-4">
              {language.code === 'ar' ? 'ما الذي نقدمه:' : 'What We Offer:'}
            </h3>
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                language.code === 'ar' ? 'رواتب تنافسية' : 'Competitive Salaries',
                language.code === 'ar' ? 'تأمين صحي شامل' : 'Comprehensive Health Insurance',
                language.code === 'ar' ? 'فرص التطوير المهني' : 'Professional Development',
                language.code === 'ar' ? 'بيئة عمل مرنة' : 'Flexible Work Environment',
                language.code === 'ar' ? 'برامج مكافآت' : 'Bonus Programs',
                language.code === 'ar' ? 'أنشطة اجتماعية' : 'Team Activities'
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-center"
                >
                  <div className="bg-green-100 rounded-full p-1 mr-3 rtl:mr-0 rtl:ml-3">
                    <CheckIcon className="h-4 w-4 text-green-600" />
                  </div>
                  <span className="text-gray-700">{item}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Open Positions */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-3xl font-bold text-navy-900 mb-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            {language.code === 'ar' ? 'الوظائف المتاحة' : 'Open Positions'}
          </motion.h2>

          {loading ? (
            <div className="text-center text-gray-500 py-8">
              {language.code === 'ar' ? 'جاري التحميل...' : 'Loading...'}
            </div>
          ) : error ? (
            <div className="text-center text-red-500 py-8">{error}</div>
          ) : (
            <motion.div
              className="space-y-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {openPositions.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  {language.code === 'ar' ? 'لا توجد وظائف متاحة حالياً.' : 'No open positions at the moment.'}
                </div>
              ) : (
                openPositions.map((position, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1"
                  >
                    <div className="p-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-navy-900">{position.title}</h3>
                        <div className="bg-gradient-to-br from-navy-100 to-navy-200 text-navy-700 text-sm px-3 py-1 rounded-full">
                          {position.department}
                        </div>
                      </div>
                      <div className="flex items-center mt-2 text-sm text-gray-600 flex-wrap gap-4">
                        <div className="flex items-center">
                          <BriefcaseIcon className="h-4 w-4 rtl:ml-1 ltr:mr-1" />
                          {position.type}
                        </div>
                        <div className="flex items-center">
                          <svg className="h-4 w-4 rtl:ml-1 ltr:mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          {position.location}
                        </div>
                      </div>
                      <p className="mt-4 text-gray-700">{position.description}</p>
                      <div className="mt-6">
                        <motion.button
                          className="flex items-center text-navy-600 hover:text-navy-800 transition-colors font-medium"
                          whileHover={{ x: isRTL ? -5 : 5 }}
                        >
                          <span>
                            {language.code === 'ar' ? 'معرفة المزيد وتقديم الطلب' : 'Learn More & Apply'}
                          </span>
                          <ArrowRightIcon className={`h-5 w-5 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </motion.div>
          )}

          {/* No Positions Available (kept for resume submission) */}
          <motion.div
            className="mt-8 bg-gradient-to-r from-navy-50 to-navy-100 rounded-xl p-6 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-700 mb-4">
              {language.code === 'ar'
                ? 'لا ترى الوظيفة المناسبة لك؟ أرسل سيرتك الذاتية وسنتواصل معك عند توفر فرص مناسبة.'
                : "Don't see a role that fits? Send us your resume and we'll contact you when suitable opportunities arise."}
            </p>
            <motion.button
              className="bg-gradient-to-r from-navy-600 to-navy-700 text-white px-6 py-3 rounded-lg hover:from-navy-700 hover:to-navy-800 transition-all shadow-md hover:shadow-lg"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {language.code === 'ar' ? 'إرسال السيرة الذاتية' : 'Submit Resume'}
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default CareersPage;