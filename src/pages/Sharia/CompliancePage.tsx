import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  ShieldCheckIcon,
  DocumentTextIcon,
  UserGroupIcon,
  CheckCircleIcon,
  ClipboardDocumentCheckIcon,
  ScaleIcon
} from '@heroicons/react/24/outline';

const CompliancePage: React.FC = () => {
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

  const complianceAreas = [
    {
      icon: ShieldCheckIcon,
      title: language.code === 'ar' ? 'الامتثال الشرعي' : 'Sharia Compliance',
      description: language.code === 'ar'
        ? 'جميع استثماراتنا متوافقة 100% مع أحكام الشريعة الإسلامية ومراجعة من قبل هيئة الرقابة الشرعية'
        : 'All our investments are 100% Sharia-compliant and reviewed by our Sharia Supervisory Board'
    },
    {
      icon: DocumentTextIcon,
      title: language.code === 'ar' ? 'الامتثال التنظيمي' : 'Regulatory Compliance',
      description: language.code === 'ar'
        ? 'نلتزم بجميع القوانين واللوائح المحلية والدولية في مجال الاستثمار العقاري'
        : 'We comply with all local and international laws and regulations in real estate investment'
    },
    {
      icon: UserGroupIcon,
      title: language.code === 'ar' ? 'حماية المستثمرين' : 'Investor Protection',
      description: language.code === 'ar'
        ? 'نطبق أعلى معايير حماية المستثمرين وضمان شفافية جميع العمليات'
        : 'We apply the highest standards of investor protection and ensure transparency in all operations'
    },
    {
      icon: ClipboardDocumentCheckIcon,
      title: language.code === 'ar' ? 'إدارة المخاطر' : 'Risk Management',
      description: language.code === 'ar'
        ? 'لدينا إطار شامل لإدارة المخاطر يضمن حماية استثمارات عملائنا'
        : 'We have a comprehensive risk management framework that ensures protection of our clients\' investments'
    },
    {
      icon: ScaleIcon,
      title: language.code === 'ar' ? 'العدالة والشفافية' : 'Fairness & Transparency',
      description: language.code === 'ar'
        ? 'نضمن العدالة في التعامل مع جميع المستثمرين والشفافية في جميع العمليات'
        : 'We ensure fairness in dealing with all investors and transparency in all operations'
    },
    {
      icon: CheckCircleIcon,
      title: language.code === 'ar' ? 'مراجعة مستمرة' : 'Continuous Review',
      description: language.code === 'ar'
        ? 'نقوم بمراجعة دورية لجميع عملياتنا لضمان الامتثال المستمر'
        : 'We conduct regular reviews of all our operations to ensure continuous compliance'
    }
  ];

  const complianceFramework = [
    {
      title: language.code === 'ar' ? 'هيئة الرقابة الشرعية' : 'Sharia Supervisory Board',
      description: language.code === 'ar'
        ? 'تتكون هيئة الرقابة الشرعية من علماء معتمدين يراجعون جميع منتجاتنا الاستثمارية'
        : 'Our Sharia Supervisory Board consists of certified scholars who review all our investment products'
    },
    {
      title: language.code === 'ar' ? 'الهيئة العامة للرقابة المالية' : 'Financial Regulatory Authority',
      description: language.code === 'ar'
        ? 'نعمل تحت إشراف الهيئة العامة للرقابة المالية ونلتزم بجميع قراراتها ولوائحها'
        : 'We operate under the supervision of the Financial Regulatory Authority and comply with all its decisions and regulations'
    },
    {
      title: language.code === 'ar' ? 'معايير AAOIFI' : 'AAOIFI Standards',
      description: language.code === 'ar'
        ? 'نطبق معايير هيئة المحاسبة والمراجعة للمؤسسات المالية الإسلامية (AAOIFI)'
        : 'We apply the standards of the Accounting and Auditing Organization for Islamic Financial Institutions (AAOIFI)'
    },
    {
      title: language.code === 'ar' ? 'ISO 31000' : 'ISO 31000',
      description: language.code === 'ar'
        ? 'نطبق معايير إدارة المخاطر الدولية ISO 31000 لضمان أفضل ممارسات إدارة المخاطر'
        : 'We apply ISO 31000 international risk management standards to ensure best practices in risk management'
    }
  ];

  return (
    <div className={`min-h-screen bg-gray-50 ${isRTL ? 'font-arabic' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-600 to-green-800 text-white py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {language.code === 'ar' ? 'الامتثال والحوكمة' : 'Compliance & Governance'}
            </h1>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
              {language.code === 'ar'
                ? 'نلتزم بأعلى معايير الحوكمة والامتثال لضمان استثمارات آمنة ومتوافقة مع الشريعة'
                : 'We adhere to the highest standards of governance and compliance to ensure safe and Sharia-compliant investments'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Compliance Areas */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
              {language.code === 'ar' ? 'مجالات الامتثال' : 'Compliance Areas'}
            </h2>
            <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
              {language.code === 'ar'
                ? 'نغطي جميع جوانب الامتثال اللازمة لضمان استثمارات آمنة ومتوافقة'
                : 'We cover all necessary compliance aspects to ensure safe and compliant investments'}
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {complianceAreas.map((area, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <area.icon className="w-6 h-6 text-green-600" />
                    </div>
                    <h3 className={`text-xl font-semibold text-gray-900 ${isRTL ? 'mr-4' : 'ml-4'}`}>
                      {area.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {area.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Compliance Framework */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 md:p-12 shadow-lg"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
              {language.code === 'ar' ? 'إطار الامتثال' : 'Compliance Framework'}
            </h2>
            <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
              {language.code === 'ar'
                ? 'نعمل وفقاً لإطار شامل للامتثال يضمن أعلى معايير الجودة والشفافية'
                : 'We operate according to a comprehensive compliance framework that ensures the highest standards of quality and transparency'}
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              {complianceFramework.map((framework, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="border border-gray-200 rounded-xl p-6 hover:border-green-300 transition-colors duration-300"
                >
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {framework.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {framework.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-20 text-center"
          >
            <div className="bg-green-50 rounded-2xl p-8 md:p-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {language.code === 'ar' ? 'لديك استفسار حول الامتثال؟' : 'Have a Compliance Question?'}
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                {language.code === 'ar'
                  ? 'فريق الامتثال لدينا مستعد للإجابة على جميع استفساراتكم ومساعدتكم'
                  : 'Our compliance team is ready to answer all your questions and assist you'}
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-300"
              >
                {language.code === 'ar' ? 'تواصل معنا' : 'Contact Us'}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default CompliancePage;
