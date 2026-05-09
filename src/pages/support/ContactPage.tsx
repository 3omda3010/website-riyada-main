import React, { useState, useMemo, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import { useSettings } from '../../contexts/SettingsContext';
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';
import api from '../../api';

const ContactPage: React.FC = () => {
  const { language } = useLanguage();
  const { settings } = useSettings();
  const isRTL = language.code === 'ar';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Memoize contactInfo and subjectOptions to avoid recalculation on every render
  const contactInfo = useMemo(() => [
    {
      icon: PhoneIcon,
      title: language.code === 'ar' ? 'اتصل بنا' : 'Call Us',
      content: settings?.about?.phone || '+20 2 123 456 789',
      action: `tel:${settings?.about?.phone || '+20212345678'}`
    },
    {
      icon: EnvelopeIcon,
      title: language.code === 'ar' ? 'راسلنا' : 'Email Us',
      content: settings?.about?.email || 'info@riyada.eg',
      action: `mailto:${settings?.about?.email || 'info@riyada.eg'}`
    },
    {
      icon: MapPinIcon,
      title: language.code === 'ar' ? 'زورنا' : 'Visit Us',
      content: settings?.about?.address || (language.code === 'ar' ? 'القاهرة الجديدة، مصر' : 'New Cairo, Egypt'),
      action: 'https://maps.google.com/?q=New+Cairo+Egypt'
    }
  ], [language.code, settings]);

  const subjectOptions = useMemo(() => [
    { value: '', label: language.code === 'ar' ? 'اختر موضوعاً' : 'Select a subject' },
    { value: 'investment', label: language.code === 'ar' ? 'استفسار استثماري' : 'Investment Inquiry' },
    { value: 'support', label: language.code === 'ar' ? 'الدعم الفني' : 'Technical Support' },
    { value: 'feedback', label: language.code === 'ar' ? 'اقتراحات وملاحظات' : 'Feedback' },
    { value: 'partnership', label: language.code === 'ar' ? 'شراكات الأعمال' : 'Business Partnership' },
    { value: 'other', label: language.code === 'ar' ? 'موضوع آخر' : 'Other Subject' }
  ], [language.code]);

  // Memoize handlers to avoid unnecessary re-renders
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => {
      if (prev[name as keyof typeof prev] === value) return prev;
      return { ...prev, [name]: value };
    });
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus('idle');
    try {
      await api.post(`/api/contact`, formData);
      setFormStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      setFormStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setFormStatus('idle'), 5000);
    }
  }, [formData]);

  return (
    <motion.section 
      className="py-20 bg-gradient-to-b from-navy-50 to-white" 
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <motion.div 
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-navy-900 mb-6">
            {language.code === 'ar' ? 'تواصل معنا' : 'Contact Us'}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {language.code === 'ar'
              ? 'نحن هنا للإجابة على استفساراتك ومساعدتك في رحلتك الاستثمارية'
              : 'We are here to answer your questions and help you in your investment journey'}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-500 to-gold-300 mx-auto rounded-full mt-6"></div>
        </motion.div>

        {/* Contact Cards */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {contactInfo.map((item, index) => (
            <motion.a
              key={index}
              href={item.action}
              target={item.icon === MapPinIcon ? "_blank" : "_self"}
              rel="noreferrer"
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all p-8 text-center flex flex-col items-center group"
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-navy-100 to-navy-50 rounded-full p-4 w-16 h-16 flex items-center justify-center mb-4 group-hover:from-gold-100 group-hover:to-gold-50 transition-all">
                <item.icon className="h-8 w-8 text-navy-600 group-hover:text-gold-600 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.content}</p>
            </motion.a>
          ))}
        </motion.div>

        {/* Form and Map Section */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-white rounded-2xl shadow-2xl p-8 relative overflow-hidden"
          >
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-gold-100 rounded-full mix-blend-multiply opacity-20 filter blur-xl"></div>
            
            <h2 className="text-2xl font-bold text-navy-900 mb-6">
              {language.code === 'ar' ? 'أرسل لنا رسالة' : 'Send Us a Message'}
            </h2>

            <AnimatePresence>
              {formStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-start"
                >
                  <CheckCircleIcon className="h-5 w-5 text-green-500 rtl:ml-2 ltr:mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-green-800">
                    {language.code === 'ar'
                      ? 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.'
                      : 'Your message has been sent successfully! We will contact you soon.'}
                  </span>
                </motion.div>
              )}

              {formStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start"
                >
                  <ExclamationCircleIcon className="h-5 w-5 text-red-500 rtl:ml-2 ltr:mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-red-800">
                    {language.code === 'ar'
                      ? 'حدث خطأ أثناء إرسال رسالتك. يرجى المحاولة مرة أخرى.'
                      : 'An error occurred while sending your message. Please try again.'}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    {language.code === 'ar' ? 'الاسم الكامل' : 'Full Name'}*
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-gold-500 transition-all"
                    placeholder={language.code === 'ar' ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                  />
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    {language.code === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}*
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-gold-500 transition-all"
                    placeholder={language.code === 'ar' ? 'أدخل بريدك الإلكتروني' : 'Enter your email'}
                  />
                </motion.div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    {language.code === 'ar' ? 'رقم الهاتف' : 'Phone Number'}
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-gold-500 transition-all"
                    placeholder={language.code === 'ar' ? 'أدخل رقم هاتفك' : 'Enter your phone number'}
                  />
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                    {language.code === 'ar' ? 'الموضوع' : 'Subject'}*
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-gold-500 transition-all appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLWNoZXZyb24tZG93biI+PHBhdGggZD0ibTYgOSA2IDYgNi02Ii8+PC9zdmc+')] bg-no-repeat bg-[position:right_0.75rem_center] bg-[size:1.2rem]"
                  >
                    {subjectOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </motion.div>
              </div>

              {/* Message Field - removed motion.div animation */}
              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  {language.code === 'ar' ? 'الرسالة' : 'Message'}*
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-gold-500 resize-none transition-all"
                  placeholder={language.code === 'ar' ? 'اكتب رسالتك هنا...' : 'Write your message here...'}
                ></textarea>
              </div>

              {/* Submit Button - removed motion.div animation */}
              <div className="text-center md:text-left">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`px-8 py-3 bg-gradient-to-r from-gold-500 to-gold-600 text-white font-medium rounded-lg shadow-md hover:from-gold-600 hover:to-gold-700 transition-all transform hover:-translate-y-0.5 ${
                    isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
                  }`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      {language.code === 'ar' ? 'جاري الإرسال...' : 'Sending...'}
                    </span>
                  ) : (
                    <span className="flex items-center justify-center">
                      {language.code === 'ar' ? 'إرسال الرسالة' : 'Send Message'}
                      <ArrowRightIcon className={`h-5 w-5 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
                    </span>
                  )}
                </button>
              </div>
            </form>
          </motion.div>

          {/* Map Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden h-full">
              <div className="rounded-lg overflow-hidden h-96 relative">
                <iframe
                  title="Riyada Office Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55251.37638908433!2d31.41121961892762!3d30.026447895411794!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583c1380ead829%3A0x7f227e67c981cf6!2sNew%20Cairo%20City%2C%20Cairo%20Governorate!5e0!3m2!1sen!2seg!4v1650000000000!5m2!1sen!2seg"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                ></iframe>
              </div>

              <div className="p-6 text-center">
                <h3 className="font-bold text-navy-900 mb-1">
                  {language.code === 'ar' ? 'مقر رياده الرئيسي' : 'Riyada Headquarters'}
                </h3>
                <p className="text-gray-600 text-sm">
                  {language.code === 'ar'
                    ? 'التجمع الخامس، القاهرة الجديدة، القاهرة، مصر'
                    : '5th Settlement, New Cairo, Cairo, Egypt'}
                </p>
                <div className="mt-4">
                  <a
                    href="https://maps.google.com/?q=New+Cairo+Egypt"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center text-gold-600 hover:text-gold-700 text-sm font-medium transition-colors"
                  >
                    {language.code === 'ar' ? 'الحصول على الاتجاهات' : 'Get Directions'}
                    <ArrowRightIcon className={`h-4 w-4 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* FAQs Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h2 className="text-2xl font-bold text-navy-900 mb-4">
            {language.code === 'ar' ? 'لديك المزيد من الأسئلة؟' : 'Have More Questions?'}
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            {language.code === 'ar'
              ? 'تحقق من الأسئلة الشائعة لدينا للحصول على إجابات سريعة'
              : 'Check our frequently asked questions for quick answers'}
          </p>
          <Link
            to="/faq"
            className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-navy-600 to-navy-700 text-white font-medium rounded-lg shadow-md hover:from-navy-700 hover:to-navy-800 transition-all transform hover:-translate-y-0.5"
          >
            {language.code === 'ar' ? 'الأسئلة الشائعة' : 'Visit FAQ Page'}
            <ArrowRightIcon className={`h-5 w-5 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ContactPage;