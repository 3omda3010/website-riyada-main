import React from 'react';
import { ArrowLeftIcon, HomeIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
    const { language } = useLanguage();
    const isRTL = language.code === 'ar';
    const navigate = useNavigate();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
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

    return (
        <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-900 to-navy-700 px-4 py-20">
            <motion.div 
                className="max-w-3xl bg-white rounded-2xl shadow-2xl p-10 text-center overflow-hidden"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.div 
                        className="relative mb-8"
                        variants={itemVariants}
                    >
                        <div className="absolute -left-10 -top-10 w-24 h-24 bg-gold-100 rounded-full mix-blend-multiply opacity-20"></div>
                        <div className="absolute -right-10 -bottom-10 w-24 h-24 bg-gold-100 rounded-full mix-blend-multiply opacity-20"></div>
                        <motion.h1 
                            className="text-8xl font-bold text-navy-900 mb-4 relative"
                            variants={itemVariants}
                        >
                            404
                        </motion.h1>
                    </motion.div>

                    <motion.h2 
                        className="text-3xl font-semibold text-gold-600 mb-4"
                        variants={itemVariants}
                    >
                        {language.code === 'ar' ? 'الصفحة غير موجودة' : 'Page Not Found'}
                    </motion.h2>

                    <motion.p 
                        className="text-gray-600 text-lg mb-8 leading-relaxed max-w-2xl mx-auto"
                        variants={itemVariants}
                    >
                        {language.code === 'ar'
                            ? 'عذرًا، الصفحة التي تبحث عنها غير متوفرة أو قد تم نقلها.'
                            : 'Sorry, the page you are looking for doesn\'t exist or has been moved.'}
                    </motion.p>

                    <motion.div 
                        className={`flex ${isRTL ? 'flex-row-reverse' : 'flex-row'} justify-center gap-4`}
                        variants={itemVariants}
                    >
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Link
                                to="/"
                                className="inline-flex items-center gap-3 bg-gold-500 hover:bg-gold-600 text-white px-6 py-3 rounded-xl shadow-md transition-all"
                            >
                                <HomeIcon className="h-5 w-5" />
                                {language.code === 'ar' ? 'العودة إلى الرئيسية' : 'Back to Home'}
                            </Link>
                        </motion.div>
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <button
                                onClick={() => navigate(-1)}
                                className="inline-flex items-center gap-3 border border-gray-300 bg-white px-6 py-3 rounded-xl text-gray-700 hover:bg-gray-50 transition-all"
                            >
                                <ArrowLeftIcon
                                    className={`h-5 w-5 ${isRTL ? 'rotate-180' : ''}`}
                                />
                                {language.code === 'ar' ? 'العودة للخلف' : 'Go Back'}
                            </button>
                        </motion.div>
                    </motion.div>
                </motion.div>

                {/* Decorative elements */}
                <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-gold-100 rounded-full mix-blend-multiply filter blur-xl opacity-20"></div>
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-gold-100 rounded-full mix-blend-multiply filter blur-xl opacity-20"></div>
            </motion.div>
        </section>
    );
};

export default NotFoundPage;