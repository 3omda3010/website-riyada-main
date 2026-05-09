import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import {
  DevicePhoneMobileIcon,
  QrCodeIcon,
  ShieldCheckIcon,
  BellIcon,
  CurrencyDollarIcon,
  GlobeAltIcon,
  ArrowDownTrayIcon,
  DeviceTabletIcon,
  ComputerDesktopIcon,
  ArrowUpIcon,
  ArrowTrendingUpIcon,
} from '@heroicons/react/24/outline';
import { FaApple, FaGooglePlay } from "react-icons/fa6";

const AppDownloadPage: React.FC = () => {
  const { language } = useLanguage();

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

  const features = [
    {
      icon: CurrencyDollarIcon,
      title: language.code === 'ar' ? 'إدارة الاستثمارات' : 'Investment Management',
      description: language.code === 'ar'
        ? 'تتبع استثماراتك وعوائدك في أي وقت ومن أي مكان'
        : 'Track your investments and returns anytime, anywhere'
    },
    {
      icon: BellIcon,
      title: language.code === 'ar' ? 'تنبيهات فورية' : 'Instant Notifications',
      description: language.code === 'ar'
        ? 'تلقي إشعارات فورية عن العوائد والفرص الجديدة'
        : 'Receive instant notifications about returns and new opportunities'
    },
    {
      icon: ShieldCheckIcon,
      title: language.code === 'ar' ? 'أمان متقدم' : 'Advanced Security',
      description: language.code === 'ar'
        ? 'حماية بيومترية وتشفير متقدم لبياناتك'
        : 'Biometric protection and advanced encryption for your data'
    },
    {
      icon: GlobeAltIcon,
      title: language.code === 'ar' ? 'دعم متعدد اللغات' : 'Multilingual Support',
      description: language.code === 'ar'
        ? 'تطبيق كامل باللغتين العربية والإنجليزية'
        : 'Full application in both Arabic and English languages'
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center ltr:lg:text-left rtl:lg:text-right"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {language.code === 'ar'
                ? 'تطبيق رياده للاستثمار العقاري الإسلامي'
                : 'Riyada Islamic Real Estate Investment App'
              }
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              {language.code === 'ar'
                ? 'احصل على تجربة استثمارية متكاملة في جيبك. تطبيق رياده يتيح لك إدارة استثماراتك العقارية المتوافقة مع الشريعة الإسلامية بكل سهولة وأمان.'
                : 'Get a complete investment experience in your pocket. Riyada app allows you to manage your Sharia-compliant real estate investments with ease and security.'
              }
            </p>

            {/* Download Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <motion.a
                href="#"
                className="flex items-center justify-center gap-4 bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-900 transition-all hover:-translate-y-1"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FaApple className='text-[30px]'/>
                <div className="ltr:text-left rtl:text-right">
                  <div className="text-xs">{language.code === 'ar' ? 'تحميل من' : 'Download on the'}</div>
                  <div className="text-xl font-semibold">App Store</div>
                </div>
              </motion.a>
              <motion.a
                href="#"
                className="flex items-center justify-center gap-4 bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-900 transition-all hover:-translate-y-1"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FaGooglePlay className='text-[30px]'/>
                <div className="ltr:text-left rtl:text-right">
                  <div className="text-xs">{language.code === 'ar' ? 'احصل عليه من' : 'GET IT ON'}</div>
                  <div className="text-xl font-semibold">Google Play</div>
                </div>
              </motion.a>
            </motion.div>

            {/* QR Code */}
            <motion.div 
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 inline-block hover:bg-white/15 transition-all"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <div className="bg-white p-3 rounded-xl">
                  <QrCodeIcon className="h-24 w-24 text-navy-900" />
                </div>
                <div className="ltr:text-left rtl:text-right">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {language.code === 'ar' ? 'امسح الكود' : 'Scan QR Code'}
                  </h3>
                  <p className="text-gray-300">
                    {language.code === 'ar'
                      ? 'امسح رمز الاستجابة السريعة للتحميل المباشر'
                      : 'Scan the QR code for direct download'
                    }
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - App Preview */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative z-10 flex justify-center">
              <motion.div 
                className="relative w-64 h-[500px] bg-navy-900 rounded-[40px] border-4 border-gray-800 shadow-2xl overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <div className="absolute top-0 left-0 right-0 h-6 bg-black rounded-t-[36px] flex justify-center items-end pb-1">
                  <div className="w-20 h-1 bg-gray-700 rounded-full"></div>
                </div>
                <div className="w-full h-full pt-6 bg-gradient-to-b from-navy-800 to-navy-900 overflow-y-auto">
                  {/* App Screen Mockup */}
                  <div className="p-4">
                    <div className="flex justify-between items-center mb-6">
                      <div>
                        <div className="text-xs text-gray-400">
                          {language.code === 'ar' ? 'مرحباً' : 'Welcome'}
                        </div>
                        <div className="text-white font-bold">
                          {language.code === 'ar' ? 'أحمد محمد' : 'Ahmed Mohamed'}
                        </div>
                      </div>
                      <div className="w-10 h-10 bg-navy-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-lg font-bold" style={{ fontFamily: 'El Messiri, Cairo, sans-serif' }}>ر</span>
                      </div>
                    </div>

                    {/* Balance Card */}
                    <motion.div 
                      className="bg-gradient-to-r from-navy-600 to-navy-700 rounded-xl p-4 mb-6"
                      whileHover={{ y: -5 }}
                    >
                      <div className="text-xs text-gray-300 mb-1">
                        {language.code === 'ar' ? 'الرصيد الحالي' : 'Current Balance'}
                      </div>
                      <div className="text-2xl font-bold text-white mb-2">
                        769,900 {language.code === 'ar' ? 'ج.م' : 'EGP'}
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-300">
                          {language.code === 'ar' ? 'استثمارات نشطة: 4' : 'Active Investments: 4'}
                        </span>
                        <span className="text-green-400">
                          +12.5%
                        </span>
                      </div>
                    </motion.div>

                    {/* Quick Actions */}
                    <div className="grid grid-cols-4 gap-2 mb-6">
                      {[
                        { icon: ArrowDownTrayIcon, color: 'blue', text: language.code === 'ar' ? 'إيداع' : 'Deposit' },
                        { icon: ArrowUpIcon, color: 'red', text: language.code === 'ar' ? 'سحب' : 'Withdraw' },
                        { icon: ArrowTrendingUpIcon, color: 'green', text: language.code === 'ar' ? 'استثمار' : 'Invest' },
                        { icon: BellIcon, color: 'purple', text: language.code === 'ar' ? 'تنبيهات' : 'Alerts' }
                      ].map((action, index) => (
                        <motion.div 
                          key={index}
                          className="flex flex-col items-center"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <div className={`w-10 h-10 bg-${action.color}-500/20 rounded-full flex items-center justify-center mb-1`}>
                            <action.icon className={`h-5 w-5 text-${action.color}-500`} />
                          </div>
                          <span className="text-xs text-gray-300">{action.text}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Investment Cards */}
                    {[
                      { 
                        name: language.code === 'ar' ? 'حدائق العاصمة الجديدة' : 'New Capital Gardens',
                        investment: '500,000',
                        return: '+62,500',
                        progress: '50%'
                      },
                      { 
                        name: language.code === 'ar' ? 'منطقة القاهرة التجارية' : 'Cairo Business District',
                        investment: '750,000',
                        return: '+114,000',
                        progress: '75%'
                      }
                    ].map((investment, index) => (
                      <motion.div 
                        key={index}
                        className="bg-navy-700 rounded-xl p-4 mb-4 last:mb-0"
                        whileHover={{ y: -5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="flex justify-between items-center mb-3">
                          <div className="text-sm font-medium text-white">
                            {investment.name}
                          </div>
                          <div className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                            {language.code === 'ar' ? 'نشط' : 'Active'}
                          </div>
                        </div>
                        <div className="flex justify-between text-xs text-gray-300 mb-2">
                          <span>{language.code === 'ar' ? 'الاستثمار:' : 'Investment:'}</span>
                          <span>{investment.investment} {language.code === 'ar' ? 'ج.م' : 'EGP'}</span>
                        </div>
                        <div className="flex justify-between text-xs text-gray-300 mb-2">
                          <span>{language.code === 'ar' ? 'العائد:' : 'Return:'}</span>
                          <span className="text-green-400">{investment.return} {language.code === 'ar' ? 'ج.م' : 'EGP'}</span>
                        </div>
                        <div className="w-full bg-navy-600 rounded-full h-1.5 mb-1">
                          <div 
                            className="bg-gradient-to-r from-gold-500 to-gold-600 h-1.5 rounded-full" 
                            style={{ width: investment.progress }}
                          ></div>
                        </div>
                        <div className="text-xs text-right text-gray-400">
                          {investment.progress} {language.code === 'ar' ? 'مكتمل' : 'Complete'}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gold-500 rounded-full opacity-20 filter blur-3xl -z-10"></div>
            <motion.div 
              className="absolute top-20 right-10 transform rotate-12 scale-75 opacity-50"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <DeviceTabletIcon className="h-40 w-40 text-white/20" />
            </motion.div>
            <motion.div 
              className="absolute bottom-20 left-10 transform -rotate-12 scale-75 opacity-50"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
            >
              <ComputerDesktopIcon className="h-40 w-40 text-white/20" />
            </motion.div>
          </motion.div>
        </div>

        {/* Features Section */}
        <motion.div 
          className="mt-24"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-3xl font-bold text-white text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            {language.code === 'ar' ? 'مميزات التطبيق' : 'App Features'}
          </motion.h2>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/15 transition-all hover:-translate-y-2 group"
              >
                <div className="bg-gradient-to-br from-gold-500 to-gold-600 rounded-full p-3 w-14 h-14 flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Compatibility Section */}
        <motion.div 
          className="mt-24 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-3xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            {language.code === 'ar' ? 'متوافق مع جميع الأجهزة' : 'Compatible with All Devices'}
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            {language.code === 'ar'
              ? 'تطبيق رياده متاح على أجهزة iOS وAndroid، ويعمل بسلاسة على الهواتف والأجهزة اللوحية بمختلف الأحجام.'
              : 'Riyada app is available on iOS and Android devices, and works seamlessly on phones and tablets of various sizes.'
            }
          </motion.p>
          <motion.div 
            className="flex flex-wrap justify-center gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
            viewport={{ once: true }}
          >
            {[
              { icon: DevicePhoneMobileIcon, os: 'iOS', version: 'iOS 14.0+' },
              { icon: DevicePhoneMobileIcon, os: 'Android', version: 'Android 8.0+' },
              { icon: DeviceTabletIcon, os: language.code === 'ar' ? 'الأجهزة اللوحية' : 'Tablets', version: language.code === 'ar' ? 'جميع الأحجام' : 'All Sizes' }
            ].map((device, index) => (
              <motion.div 
                key={index}
                className="flex items-center bg-white/10 backdrop-blur-sm rounded-xl px-6 py-4 hover:bg-white/15 transition-all"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <device.icon className="h-8 w-8 text-white rtl:ml-3 ltr:mr-3" />
                <div className="ltr:text-left rtl:text-right">
                  <div className="text-sm text-gray-300">{device.os}</div>
                  <div className="text-white font-medium">{device.version}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Download CTA */}
        <motion.div 
          className="mt-24 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-3xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            {language.code === 'ar' ? 'حمّل التطبيق الآن' : 'Download the App Now'}
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            {language.code === 'ar'
              ? 'ابدأ رحلتك الاستثمارية مع رياده واستمتع بتجربة استثمارية متكاملة في جيبك.'
              : 'Start your investment journey with Riyada and enjoy a complete investment experience in your pocket.'
            }
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
            viewport={{ once: true }}
          >
            {[
              { 
                icon: FaApple,
                label: language.code === 'ar' ? 'تحميل من' : 'Download on the',
                store: 'App Store'
              },
              { 
                icon: FaGooglePlay,
                label: language.code === 'ar' ? 'احصل عليه من' : 'GET IT ON',
                store: 'Google Play'
              }
            ].map((store, index) => (
              <motion.a
                key={index}
                href="#"
                className="flex items-center justify-center bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-900 transition-all hover:-translate-y-1"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="h-8 w-8 rtl:ml-3 ltr:mr-3">
                <store.icon className="h-8 w-8 text-white rtl:ml-3 ltr:mr-3" />
                </div>
                <div className="ltr:text-left rtl:text-right">
                  <div className="text-xs">{store.label}</div>
                  <div className="text-xl font-semibold">{store.store}</div>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default AppDownloadPage;