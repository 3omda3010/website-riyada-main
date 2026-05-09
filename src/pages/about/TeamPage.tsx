import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  BuildingOfficeIcon, 
  AcademicCapIcon, 
  UserGroupIcon 
} from '@heroicons/react/24/outline';

const TeamPage: React.FC = () => {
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

  const executiveTeam = [
    {
      name: language.code === 'ar' ? 'أحمد محمود' : 'Ahmed Mahmoud',
      title: language.code === 'ar' ? 'الرئيس التنفيذي' : 'Chief Executive Officer',
      bio: language.code === 'ar' 
        ? 'أكثر من 15 عامًا في قطاع الاستثمار العقاري والخدمات المالية الإسلامية'
        : 'Over 15 years in real estate investment and Islamic financial services',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      name: language.code === 'ar' ? 'سارة عبد الرحمن' : 'Sara Abdulrahman',
      title: language.code === 'ar' ? 'المدير المالي' : 'Chief Financial Officer',
      bio: language.code === 'ar'
        ? 'خبرة 12 عامًا في التمويل الإسلامي والاستثمارات العقارية'
        : '12 years of experience in Islamic finance and real estate investments',
      image: 'https://images.pexels.com/photos/3746314/pexels-photo-3746314.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      name: language.code === 'ar' ? 'محمد علي' : 'Mohamed Ali',
      title: language.code === 'ar' ? 'مدير التكنولوجيا' : 'Chief Technology Officer',
      bio: language.code === 'ar'
        ? 'خبير في تطوير المنصات المالية الرقمية وتقنيات البلوكتشين'
        : 'Expert in developing digital financial platforms and blockchain technologies',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  const shariaBoard = [
    {
      name: language.code === 'ar' ? 'د. عبد الله محمد' : 'Dr. Abdullah Mohamed',
      title: language.code === 'ar' ? 'رئيس هيئة الرقابة الشرعية' : 'Head of Sharia Board',
      bio: language.code === 'ar'
        ? 'دكتوراه في الفقه الإسلامي وخبرة 20 عامًا في المعاملات المالية الإسلامية'
        : 'PhD in Islamic Jurisprudence with 20 years of experience in Islamic financial transactions',
      image: 'https://images.pexels.com/photos/5384445/pexels-photo-5384445.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      name: language.code === 'ar' ? 'د. فاطمة الزهراء' : 'Dr. Fatima Alzahra',
      title: language.code === 'ar' ? 'عضو هيئة الرقابة الشرعية' : 'Sharia Board Member',
      bio: language.code === 'ar'
        ? 'متخصصة في المعاملات المالية الإسلامية وأستاذة في جامعة الأزهر'
        : 'Specialist in Islamic financial transactions and professor at Al-Azhar University',
      image: 'https://images.pexels.com/photos/3727468/pexels-photo-3727468.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  const advisoryBoard = [
    {
      name: language.code === 'ar' ? 'م. خالد إبراهيم' : 'Eng. Khaled Ibrahim',
      title: language.code === 'ar' ? 'مستشار العقارات' : 'Real Estate Advisor',
      bio: language.code === 'ar'
        ? 'خبرة 25 عامًا في تطوير المشاريع العقارية الكبرى في مصر والخليج'
        : '25 years of experience in developing major real estate projects in Egypt and the Gulf',
      image: 'https://images.pexels.com/photos/2232981/pexels-photo-2232981.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      name: language.code === 'ar' ? 'د. نورا حسن' : 'Dr. Noura Hassan',
      title: language.code === 'ar' ? 'مستشار الاقتصاد' : 'Economics Advisor',
      bio: language.code === 'ar'
        ? 'أستاذة الاقتصاد وخبيرة في الأسواق المالية الناشئة'
        : 'Professor of Economics and expert in emerging financial markets',
      image: 'https://images.pexels.com/photos/3767392/pexels-photo-3767392.jpeg?auto=compress&cs=tinysrgb&w=300'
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
            {language.code === 'ar' ? 'فريق رياده' : 'Our Team'}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {language.code === 'ar'
              ? 'مجموعة من الخبراء المتخصصين في مجال الاستثمار العقاري الإسلامي'
              : 'A group of experts specialized in Islamic real estate investment'}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-500 to-gold-300 mx-auto rounded-full mt-6"></div>
        </motion.div>

        {/* Executive Team */}
        <motion.div 
          className="mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.div 
            className="flex items-center justify-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-navy-100 to-navy-50 rounded-full p-3 w-16 h-16 flex items-center justify-center">
              <BuildingOfficeIcon className="h-8 w-8 text-navy-600" />
            </div>
            <h2 className="text-3xl font-bold text-navy-900 rtl:mr-4 ltr:ml-4">
              {language.code === 'ar' ? 'الإدارة التنفيذية' : 'Executive Team'}
            </h2>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {executiveTeam.map((member, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 group"
              >
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-navy-900 mb-1">{member.name}</h3>
                  <div className="text-gold-600 mb-3">{member.title}</div>
                  <p className="text-gray-600">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Sharia Board */}
        <motion.div 
          className="mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.div 
            className="flex items-center justify-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-navy-100 to-navy-50 rounded-full p-3 w-16 h-16 flex items-center justify-center">
              <AcademicCapIcon className="h-8 w-8 text-navy-600" />
            </div>
            <h2 className="text-3xl font-bold text-navy-900 rtl:mr-4 ltr:ml-4">
              {language.code === 'ar' ? 'هيئة الرقابة الشرعية' : 'Sharia Supervisory Board'}
            </h2>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {shariaBoard.map((member, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-2"
              >
                <div className="grid grid-cols-1 md:grid-cols-3">
                  <div className="h-full relative">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent md:hidden"></div>
                  </div>
                  <div className="p-6 md:col-span-2">
                    <h3 className="text-xl font-bold text-navy-900 mb-1">{member.name}</h3>
                    <div className="text-gold-600 mb-3">{member.title}</div>
                    <p className="text-gray-600">{member.bio}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Advisory Board */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.div 
            className="flex items-center justify-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-navy-100 to-navy-50 rounded-full p-3 w-16 h-16 flex items-center justify-center">
              <UserGroupIcon className="h-8 w-8 text-navy-600" />
            </div>
            <h2 className="text-3xl font-bold text-navy-900 rtl:mr-4 ltr:ml-4">
              {language.code === 'ar' ? 'المجلس الاستشاري' : 'Advisory Board'}
            </h2>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {advisoryBoard.map((member, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-2"
              >
                <div className="grid grid-cols-1 md:grid-cols-3">
                  <div className="h-full relative">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent md:hidden"></div>
                  </div>
                  <div className="p-6 md:col-span-2">
                    <h3 className="text-xl font-bold text-navy-900 mb-1">{member.name}</h3>
                    <div className="text-gold-600 mb-3">{member.title}</div>
                    <p className="text-gray-600">{member.bio}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default TeamPage;