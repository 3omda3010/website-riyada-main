import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  BuildingLibraryIcon,
  ShieldCheckIcon,
  CurrencyDollarIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline';

const AboutPage: React.FC = () => {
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

  // const milestones = [
  //   {
  //     year: '2021',
  //     title: language.code === 'ar' ? 'تأسيس رياده' : 'Founding of Riyada',
  //     description: language.code === 'ar' 
  //       ? 'تأسست رياده بهدف تقديم حلول استثمارية متوافقة مع الشريعة في سوق العقارات المصري'
  //       : 'Riyada was founded with the goal of providing Sharia-compliant investment solutions in the Egyptian real estate market'
  //   },
  //   {
  //     year: '2022',
  //     title: language.code === 'ar' ? 'الحصول على التراخيص' : 'Licensing & Approvals',
  //     description: language.code === 'ar'
  //       ? 'الحصول على التراخيص الرسمية واعتماد هيئة الرقابة الشرعية'
  //       : 'Obtained official licenses and Sharia Supervisory Board approval'
  //   },
  //   {
  //     year: '2023',
  //     title: language.code === 'ar' ? 'إطلاق المنصة الرقمية' : 'Digital Platform Launch',
  //     description: language.code === 'ar'
  //       ? 'إطلاق المنصة الرقمية لتسهيل الاستثمار العقاري للمستثمرين الأفراد'
  //       : 'Launched the digital platform to facilitate real estate investment for individual investors'
  //   },
  //   {
  //     year: '2024',
  //     title: language.code === 'ar' ? 'إطلاق تطبيق الجوال' : 'Mobile App Launch',
  //     description: language.code === 'ar'
  //       ? 'إطلاق تطبيق الجوال لتوفير تجربة استثمارية متكاملة في أي وقت ومن أي مكان'
  //       : 'Launched the mobile app to provide a complete investment experience anytime, anywhere'
  //   }
  // ];

  const values = [
    {
      icon: ShieldCheckIcon,
      title: language.code === 'ar' ? 'الالتزام الشرعي' : 'Sharia Compliance',
      description: language.code === 'ar'
        ? 'نلتزم بتوفير حلول استثمارية متوافقة 100% مع الشريعة الإسلامية'
        : 'We commit to providing 100% Sharia-compliant investment solutions'
    },
    {
      icon: BuildingLibraryIcon,
      title: language.code === 'ar' ? 'الشفافية' : 'Transparency',
      description: language.code === 'ar'
        ? 'نؤمن بالشفافية الكاملة في جميع معاملاتنا وعملياتنا'
        : 'We believe in complete transparency in all our transactions and operations'
    },
    {
      icon: CurrencyDollarIcon,
      title: language.code === 'ar' ? 'النمو المستدام' : 'Sustainable Growth',
      description: language.code === 'ar'
        ? 'نسعى لتحقيق عوائد مستدامة طويلة الأجل لمستثمرينا'
        : 'We strive for sustainable long-term returns for our investors'
    },
    {
      icon: UserGroupIcon,
      title: language.code === 'ar' ? 'تمكين المستثمرين' : 'Investor Empowerment',
      description: language.code === 'ar'
        ? 'نعمل على تمكين المستثمرين عبر المعرفة والأدوات المتقدمة'
        : 'We work to empower investors through knowledge and advanced tools'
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
            {language.code === 'ar' ? 'عن رياده' : 'About Riyada'}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {language.code === 'ar'
              ? 'منصة الاستثمار العقاري الإسلامي الرائدة في مصر'
              : 'The leading Islamic real estate investment platform in Egypt'}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-500 to-gold-300 mx-auto rounded-full mt-6"></div>
        </motion.div>

        {/* Our Story */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "-100px" }}
          className="bg-white rounded-2xl shadow-2xl p-8 mb-16 relative overflow-hidden"
        >
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-gold-100 rounded-full mix-blend-multiply opacity-20 filter blur-xl"></div>
          <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-gold-100 rounded-full mix-blend-multiply opacity-20 filter blur-xl"></div>
          
          <h2 className="text-3xl font-bold text-navy-900 mb-6 relative">
            {language.code === 'ar' ? 'قصتنا' : 'Our Story'}
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                {language.code === 'ar'
                  ? 'انطلقت رياده من فكرة بسيطة: كيف يمكننا جعل الاستثمار العقاري متاحاً للجميع مع الالتزام التام بمبادئ الشريعة الإسلامية؟ رحلتنا بدأت في عام 2021 بفريق صغير يمتلك رؤية كبيرة لإحداث تغيير في سوق الاستثمار العقاري في مصر.'
                  : 'Riyada started with a simple idea: how can we make real estate investment accessible to everyone while fully adhering to Islamic Sharia principles? Our journey began in 2021 with a small team that had a big vision to make a difference in the Egyptian real estate investment market.'
                }
              </p>
              <p className="text-gray-700 leading-relaxed">
                {language.code === 'ar'
                  ? 'اليوم، أصبحت رياده المنصة الرائدة للاستثمار العقاري الإسلامي في مصر، مع آلاف المستثمرين الذين يثقون بنا لتنمية ثرواتهم بطريقة حلال وآمنة. نفخر بأننا نجمع بين التكنولوجيا المتطورة والالتزام الشرعي لتقديم تجربة استثمارية فريدة ومربحة.'
                  : 'Today, Riyada has become the leading Islamic real estate investment platform in Egypt, with thousands of investors who trust us to grow their wealth in a halal and secure way. We take pride in combining advanced technology with Sharia compliance to provide a unique and profitable investment experience.'
                }
              </p>
            </div>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt={language.code === 'ar' ? 'قصة رياده' : 'Riyada Story'}
                className="rounded-xl shadow-lg w-full h-80 object-cover hover:scale-[1.01] transition-transform duration-300"
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Our Values */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">
              {language.code === 'ar' ? 'قيمنا الأساسية' : 'Our Core Values'}
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              {language.code === 'ar'
                ? 'المبادئ التي تقود كل قرار نتخذه وتشكل ثقافتنا'
                : 'The principles that guide every decision we make and shape our culture'}
            </p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {values.map((value, index) => (
              <motion.div 
                key={index} 
                variants={itemVariants}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 group"
              >
                <div className={`bg-gradient-to-br from-navy-100 to-navy-50 rounded-full p-3 w-16 h-16 flex items-center justify-center mb-4 ${isRTL ? 'mx-auto lg:mx-0' : ''} group-hover:from-gold-100 group-hover:to-gold-50 transition-all`}>
                  <value.icon className="h-8 w-8 text-navy-600 group-hover:text-gold-600 transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-navy-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Milestones */}
        {/* <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-2xl p-8 relative overflow-hidden"
        >
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-gold-100 rounded-full mix-blend-multiply opacity-10 filter blur-xl"></div>
          <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-gold-100 rounded-full mix-blend-multiply opacity-10 filter blur-xl"></div>
          
          <div className="text-center mb-10 relative">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">
              {language.code === 'ar' ? 'معالم مهمة في مسيرتنا' : 'Our Milestones'}
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              {language.code === 'ar'
                ? 'رحلتنا في تطوير حلول استثمارية إسلامية مبتكرة'
                : 'Our journey in developing innovative Islamic investment solutions'}
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-gold-500 to-gold-300"></div>
            
            <div className="space-y-16">
              {milestones.map((milestone, index) => (
                <motion.div 
                  key={index} 
                  className="relative"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="absolute left-1/2 transform -translate-x-1/2 -mt-3 w-6 h-6 rounded-full bg-gradient-to-br from-gold-500 to-gold-300 border-4 border-white shadow-lg"></div>
                  
                  <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 ${index % 2 === 0 ? '' : 'md:rtl:flex-row-reverse md:flex-row-reverse'}`}>
                    <div className={`md:text-right ${index % 2 !== 0 && !isRTL ? 'md:text-left' : ''} ${index % 2 === 0 && isRTL ? 'md:text-left' : ''}`}>
                      <div className="bg-gradient-to-br from-navy-50 to-navy-100 rounded-lg p-5 inline-block mb-2">
                        <span className="text-navy-900 font-bold">{milestone.year}</span>
                      </div>
                      <h3 className="text-xl font-bold text-navy-900 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                    <div className="hidden md:block"></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div> */}
      </div>
    </motion.section>
  );
};

export default AboutPage;