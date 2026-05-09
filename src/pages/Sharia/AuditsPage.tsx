import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  ClipboardDocumentCheckIcon,
  ShieldCheckIcon,
  DocumentMagnifyingGlassIcon,
  CheckBadgeIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

const AuditsPage: React.FC = () => {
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

  const auditTypes = [
    {
      icon: ShieldCheckIcon,
      title: language.code === 'ar' ? 'المراجعة الشرعية' : 'Sharia Audit',
      description: language.code === 'ar'
        ? 'مراجعة دورية من قبل هيئة الرقابة الشرعية للتأكد من توافق جميع العمليات مع أحكام الشريعة'
        : 'Regular review by the Sharia Supervisory Board to ensure all operations comply with Sharia rules',
      frequency: language.code === 'ar' ? 'ربع سنوية' : 'Quarterly'
    },
    {
      icon: DocumentMagnifyingGlassIcon,
      title: language.code === 'ar' ? 'المراجعة المالية' : 'Financial Audit',
      description: language.code === 'ar'
        ? 'مراجعة شاملة للبيانات المالية والحسابات من قبل مراجعين معتمدين'
        : 'Comprehensive review of financial statements and accounts by certified auditors',
      frequency: language.code === 'ar' ? 'سنوية' : 'Annual'
    },
    {
      icon: ClipboardDocumentCheckIcon,
      title: language.code === 'ar' ? 'مراجعة العمليات' : 'Operational Audit',
      description: language.code === 'ar'
        ? 'فحص العمليات التشغيلية والإجراءات الداخلية لضمان الكفاءة والامتثال'
        : 'Examination of operational processes and internal procedures to ensure efficiency and compliance',
      frequency: language.code === 'ar' ? 'نصف سنوية' : 'Bi-annual'
    },
    {
      icon: ChartBarIcon,
      title: language.code === 'ar' ? 'مراجعة المخاطر' : 'Risk Audit',
      description: language.code === 'ar'
        ? 'تقييم وإدارة المخاطر المختلفة التي قد تواجه الاستثمارات والعمليات'
        : 'Assessment and management of various risks that may face investments and operations',
      frequency: language.code === 'ar' ? 'ربع سنوية' : 'Quarterly'
    }
  ];

  const auditProcess = [
    {
      step: 1,
      title: language.code === 'ar' ? 'التخطيط والإعداد' : 'Planning & Preparation',
      description: language.code === 'ar'
        ? 'وضع خطة المراجعة وتحديد النطاق والأهداف'
        : 'Developing audit plan and defining scope and objectives'
    },
    {
      step: 2,
      title: language.code === 'ar' ? 'جمع البيانات' : 'Data Collection',
      description: language.code === 'ar'
        ? 'جمع وتحليل البيانات والوثائق المطلوبة'
        : 'Collecting and analyzing required data and documents'
    },
    {
      step: 3,
      title: language.code === 'ar' ? 'التحليل والفحص' : 'Analysis & Examination',
      description: language.code === 'ar'
        ? 'فحص وتحليل العمليات والإجراءات بدقة'
        : 'Careful examination and analysis of processes and procedures'
    },
    {
      step: 4,
      title: language.code === 'ar' ? 'إعداد التقرير' : 'Report Preparation',
      description: language.code === 'ar'
        ? 'إعداد تقرير شامل بالنتائج والتوصيات'
        : 'Preparing comprehensive report with findings and recommendations'
    },
    {
      step: 5,
      title: language.code === 'ar' ? 'المتابعة والتطبيق' : 'Follow-up & Implementation',
      description: language.code === 'ar'
        ? 'متابعة تطبيق التوصيات والتحسينات المطلوبة'
        : 'Following up on implementation of recommendations and required improvements'
    }
  ];

  const recentAudits = [
    {
      date: '2024',
      type: language.code === 'ar' ? 'المراجعة الشرعية السنوية' : 'Annual Sharia Audit',
      status: language.code === 'ar' ? 'مكتملة' : 'Completed',
      result: language.code === 'ar' ? 'نتائج إيجابية - امتثال كامل' : 'Positive Results - Full Compliance'
    },
    {
      date: '2024',
      type: language.code === 'ar' ? 'المراجعة المالية' : 'Financial Audit',
      status: language.code === 'ar' ? 'مكتملة' : 'Completed',
      result: language.code === 'ar' ? 'رأي نظيف بدون تحفظات' : 'Clean Opinion Without Reservations'
    },
    {
      date: '2024',
      type: language.code === 'ar' ? 'مراجعة إدارة المخاطر' : 'Risk Management Audit',
      status: language.code === 'ar' ? 'مكتملة' : 'Completed',
      result: language.code === 'ar' ? 'تقييم ممتاز للضوابط الداخلية' : 'Excellent Assessment of Internal Controls'
    }
  ];

  return (
    <div className={`min-h-screen bg-gray-50 ${isRTL ? 'font-arabic' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {language.code === 'ar' ? 'المراجعة والتدقيق' : 'Audits & Reviews'}
            </h1>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
              {language.code === 'ar'
                ? 'نخضع لمراجعات دورية شاملة لضمان أعلى معايير الجودة والشفافية في جميع عملياتنا'
                : 'We undergo comprehensive periodic reviews to ensure the highest standards of quality and transparency in all our operations'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Audit Types */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
              {language.code === 'ar' ? 'أنواع المراجعة' : 'Types of Audits'}
            </h2>
            <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
              {language.code === 'ar'
                ? 'نخضع لأنواع مختلفة من المراجعات الدورية لضمان الامتثال والجودة'
                : 'We undergo different types of periodic audits to ensure compliance and quality'}
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              {auditTypes.map((audit, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <audit.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className={`${isRTL ? 'mr-4' : 'ml-4'} flex-1`}>
                      <h3 className="text-xl font-semibold text-gray-900">
                        {audit.title}
                      </h3>
                      <span className="text-sm text-blue-600 font-medium">
                        {audit.frequency}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {audit.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Audit Process */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
              {language.code === 'ar' ? 'عملية المراجعة' : 'Audit Process'}
            </h2>
            <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
              {language.code === 'ar'
                ? 'نتبع منهجية علمية منظمة في عمليات المراجعة لضمان الشمولية والدقة'
                : 'We follow a systematic scientific methodology in audit processes to ensure comprehensiveness and accuracy'}
            </p>

            <div className="relative">
              {auditProcess.map((step, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`flex items-center mb-8 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`bg-white rounded-xl p-6 shadow-lg max-w-md ${index % 2 === 0 ? '' : 'text-right'}`}>
                    <div className="flex items-center mb-3">
                      <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                        {step.step}
                      </div>
                      <h3 className={`text-lg font-semibold text-gray-900 ${isRTL ? 'mr-3' : 'ml-3'}`}>
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-gray-600">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Recent Audits */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 md:p-12 shadow-lg"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
              {language.code === 'ar' ? 'المراجعات الحديثة' : 'Recent Audits'}
            </h2>
            <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
              {language.code === 'ar'
                ? 'نتائج أحدث المراجعات التي خضعت لها شركتنا'
                : 'Results of the latest audits our company has undergone'}
            </p>

            <div className="space-y-6">
              {recentAudits.map((audit, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="border border-gray-200 rounded-xl p-6 hover:border-blue-300 transition-colors duration-300"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <CheckBadgeIcon className="w-5 h-5 text-green-600 mr-2" />
                        <h3 className="text-lg font-semibold text-gray-900">
                          {audit.type}
                        </h3>
                      </div>
                      <p className="text-gray-600 mb-2">
                        {audit.result}
                      </p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-500">
                        {audit.date}
                      </span>
                      <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                        {audit.status}
                      </span>
                    </div>
                  </div>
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
            className="mt-20 text-center"
          >
            <div className="bg-blue-50 rounded-2xl p-8 md:p-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {language.code === 'ar' ? 'تريد الاطلاع على تقارير المراجعة؟' : 'Want to View Audit Reports?'}
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                {language.code === 'ar'
                  ? 'يمكنك طلب الاطلاع على تقارير المراجعة المفصلة عبر التواصل مع فريق علاقات المستثمرين'
                  : 'You can request to view detailed audit reports by contacting our investor relations team'}
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300"
              >
                {language.code === 'ar' ? 'طلب التقارير' : 'Request Reports'}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AuditsPage;
