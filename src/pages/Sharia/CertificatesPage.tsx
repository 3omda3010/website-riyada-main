import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  TrophyIcon,
  ShieldCheckIcon,
  CheckBadgeIcon,
  StarIcon,
  GlobeAltIcon,
  BuildingOfficeIcon
} from '@heroicons/react/24/outline';

const CertificatesPage: React.FC = () => {
  const { language } = useLanguage();
  const isRTL = language.code === 'ar';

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

  const certificates = [
    {
      icon: ShieldCheckIcon,
      title: language.code === 'ar' ? 'شهادة الامتثال الشرعي' : 'Sharia Compliance Certificate',
      issuer: language.code === 'ar' ? 'هيئة الرقابة الشرعية' : 'Sharia Supervisory Board',
      date: '2024',
      description: language.code === 'ar'
        ? 'شهادة تؤكد توافق جميع منتجاتنا الاستثمارية مع أحكام الشريعة الإسلامية'
        : 'Certificate confirming that all our investment products comply with Islamic Sharia rules',
      status: 'active'
    },
    {
      icon: BuildingOfficeIcon,
      title: language.code === 'ar' ? 'ترخيص الهيئة العامة للرقابة المالية' : 'Financial Regulatory Authority License',
      issuer: language.code === 'ar' ? 'الهيئة العامة للرقابة المالية - مصر' : 'Financial Regulatory Authority - Egypt',
      date: '2023',
      description: language.code === 'ar'
        ? 'ترخيص رسمي لممارسة أنشطة الاستثمار والتمويل العقاري'
        : 'Official license to practice real estate investment and financing activities',
      status: 'active'
    },
    {
      icon: GlobeAltIcon,
      title: language.code === 'ar' ? 'شهادة ISO 27001' : 'ISO 27001 Certificate',
      issuer: language.code === 'ar' ? 'المنظمة الدولية للمعايير' : 'International Organization for Standardization',
      date: '2024',
      description: language.code === 'ar'
        ? 'شهادة إدارة أمن المعلومات وحماية البيانات'
        : 'Information security management and data protection certificate',
      status: 'active'
    },
    {
      icon: CheckBadgeIcon,
      title: language.code === 'ar' ? 'شهادة AAOIFI' : 'AAOIFI Certificate',
      issuer: language.code === 'ar' ? 'هيئة المحاسبة والمراجعة للمؤسسات المالية الإسلامية' : 'Accounting and Auditing Organization for Islamic Financial Institutions',
      date: '2023',
      description: language.code === 'ar'
        ? 'شهادة الامتثال لمعايير المحاسبة والمراجعة للمؤسسات المالية الإسلامية'
        : 'Certificate of compliance with accounting and auditing standards for Islamic financial institutions',
      status: 'active'
    },
    {
      icon: TrophyIcon,
      title: language.code === 'ar' ? 'جائزة أفضل منصة استثمار عقاري' : 'Best Real Estate Investment Platform Award',
      issuer: language.code === 'ar' ? 'مؤتمر التكنولوجيا المالية الشرق الأوسط' : 'Middle East FinTech Conference',
      date: '2024',
      description: language.code === 'ar'
        ? 'جائزة تقدير للابتكار في مجال الاستثمار العقاري الرقمي'
        : 'Recognition award for innovation in digital real estate investment',
      status: 'award'
    },
    {
      icon: StarIcon,
      title: language.code === 'ar' ? 'شهادة الجودة ISO 9001' : 'ISO 9001 Quality Certificate',
      issuer: language.code === 'ar' ? 'المنظمة الدولية للمعايير' : 'International Organization for Standardization',
      date: '2023',
      description: language.code === 'ar'
        ? 'شهادة إدارة الجودة وتحسين العمليات التشغيلية'
        : 'Quality management and operational process improvement certificate',
      status: 'active'
    }
  ];

  const certificationProcess = [
    {
      title: language.code === 'ar' ? 'التقديم والتحضير' : 'Application & Preparation',
      description: language.code === 'ar'
        ? 'نقوم بإعداد جميع الوثائق والمستندات المطلوبة للحصول على الشهادات'
        : 'We prepare all required documents and papers to obtain certificates'
    },
    {
      title: language.code === 'ar' ? 'التقييم والمراجعة' : 'Assessment & Review',
      description: language.code === 'ar'
        ? 'تخضع عملياتنا للتقييم والمراجعة من قبل الجهات المختصة'
        : 'Our operations undergo assessment and review by competent authorities'
    },
    {
      title: language.code === 'ar' ? 'الحصول على الشهادة' : 'Certificate Issuance',
      description: language.code === 'ar'
        ? 'بعد التأكد من الامتثال، نحصل على الشهادات والتراخيص المطلوبة'
        : 'After confirming compliance, we obtain the required certificates and licenses'
    },
    {
      title: language.code === 'ar' ? 'المتابعة والتجديد' : 'Follow-up & Renewal',
      description: language.code === 'ar'
        ? 'نحافظ على الامتثال المستمر ونجدد الشهادات عند انتهاء صلاحيتها'
        : 'We maintain continuous compliance and renew certificates when they expire'
    }
  ];

  const benefits = [
    {
      title: language.code === 'ar' ? 'الثقة والمصداقية' : 'Trust & Credibility',
      description: language.code === 'ar'
        ? 'الشهادات تعزز ثقة المستثمرين في منصتنا وخدماتنا'
        : 'Certificates enhance investor confidence in our platform and services'
    },
    {
      title: language.code === 'ar' ? 'الامتثال للمعايير' : 'Standards Compliance',
      description: language.code === 'ar'
        ? 'نضمن التزامنا بأعلى المعايير الدولية والمحلية'
        : 'We ensure our commitment to the highest international and local standards'
    },
    {
      title: language.code === 'ar' ? 'الحماية والأمان' : 'Protection & Security',
      description: language.code === 'ar'
        ? 'تضمن الشهادات حماية استثمارات وبيانات عملائنا'
        : 'Certificates ensure protection of our clients\' investments and data'
    },
    {
      title: language.code === 'ar' ? 'التحسين المستمر' : 'Continuous Improvement',
      description: language.code === 'ar'
        ? 'نسعى للحصول على المزيد من الشهادات لتطوير خدماتنا'
        : 'We strive to obtain more certificates to improve our services'
    }
  ];

  return (
    <div className={`min-h-screen bg-gray-50 ${isRTL ? 'font-arabic' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-purple-600 to-purple-800 text-white py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {language.code === 'ar' ? 'الشهادات والتراخيص' : 'Certificates & Licenses'}
            </h1>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
              {language.code === 'ar'
                ? 'نفخر بحصولنا على الشهادات والتراخيص المعتمدة التي تؤكد التزامنا بأعلى معايير الجودة والامتثال'
                : 'We are proud to have obtained accredited certificates and licenses that confirm our commitment to the highest standards of quality and compliance'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Certificates Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
              {language.code === 'ar' ? 'شهاداتنا وتراخيصنا' : 'Our Certificates & Licenses'}
            </h2>
            <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
              {language.code === 'ar'
                ? 'مجموعة شاملة من الشهادات والتراخيص التي تؤكد جودة خدماتنا والتزامنا بالمعايير'
                : 'A comprehensive collection of certificates and licenses that confirm the quality of our services and our commitment to standards'}
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {certificates.map((cert, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 relative"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <cert.icon className="w-6 h-6 text-purple-600" />
                    </div>
                    {cert.status === 'award' && (
                      <div className="absolute top-4 right-4">
                        <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2 py-1 rounded-full">
                          {language.code === 'ar' ? 'جائزة' : 'Award'}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {cert.title}
                  </h3>
                  
                  <p className="text-sm text-gray-500 mb-2">
                    {cert.issuer}
                  </p>
                  
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {cert.description}
                  </p>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-purple-600">
                      {cert.date}
                    </span>
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                      {language.code === 'ar' ? 'ساري المفعول' : 'Active'}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certification Process */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
              {language.code === 'ar' ? 'عملية الحصول على الشهادات' : 'Certification Process'}
            </h2>
            <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
              {language.code === 'ar'
                ? 'نتبع منهجية منظمة للحصول على الشهادات والحفاظ على معايير الامتثال'
                : 'We follow a systematic methodology to obtain certificates and maintain compliance standards'}
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {certificationProcess.map((step, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    {index + 1}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Benefits Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 md:p-12 shadow-lg mb-20"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
              {language.code === 'ar' ? 'فوائد الشهادات' : 'Benefits of Certificates'}
            </h2>
            <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
              {language.code === 'ar'
                ? 'الشهادات التي نحملها تقدم فوائد متعددة لشركتنا وعملائنا'
                : 'The certificates we hold provide multiple benefits for our company and clients'}
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="border border-gray-200 rounded-xl p-6 hover:border-purple-300 transition-colors duration-300"
                >
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="bg-purple-50 rounded-2xl p-8 md:p-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {language.code === 'ar' ? 'تريد التحقق من صحة شهاداتنا؟' : 'Want to Verify Our Certificates?'}
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                {language.code === 'ar'
                  ? 'يمكنك التحقق من صحة جميع شهاداتنا وتراخيصنا عبر التواصل مع الجهات المصدرة مباشرة'
                  : 'You can verify the authenticity of all our certificates and licenses by contacting the issuing authorities directly'}
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors duration-300"
              >
                {language.code === 'ar' ? 'التحقق من الشهادات' : 'Verify Certificates'}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default CertificatesPage;
