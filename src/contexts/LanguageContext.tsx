import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.investments': 'Investment Opportunities',
    'nav.howItWorks': 'How It Works',
    'nav.dashboard': 'Dashboard',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    'nav.login': 'Login',
    'nav.register': 'Register',
    
    // Hero Section
    'hero.title': 'Invest in Egyptian Real Estate',
    'hero.subtitle': 'Halal & Profitable',
    'hero.description': 'Grow your wealth through Sharia-compliant Murabaha real estate investments with guaranteed returns and transparent processes.',
    'hero.cta': 'Start Investing',
    'hero.learn': 'Learn More',
    
    // Stats
    'stats.totalInvested': 'Total Invested',
    'stats.activeProjects': 'Active Projects',
    'stats.investors': 'Happy Investors',
    'stats.avgReturn': 'Average Return',
    
    // How It Works
    'howItWorks.title': 'How Murabaha Investment Works',
    'howItWorks.step1.title': 'Choose Your Project',
    'howItWorks.step1.desc': 'Browse our carefully selected real estate projects with detailed ROI analysis',
    'howItWorks.step2.title': 'Complete KYC',
    'howItWorks.step2.desc': 'Verify your identity and complete the necessary documentation',
    'howItWorks.step3.title': 'Invest Securely',
    'howItWorks.step3.desc': 'Make your investment through our secure Murabaha-compliant process',
    'howItWorks.step4.title': 'Track & Earn',
    'howItWorks.step4.desc': 'Monitor your investment progress and receive periodic returns',
    'howItWorks.murabahaExplanation': 'Murabaha is a Sharia-compliant sale contract where the seller discloses the cost price and adds a predetermined profit margin. In real estate investment, we purchase the property (land) and sell it to the developer with a clear, agreed-upon profit. We also buy raw materials and sell them to the developer with a clear and agreed-upon profit.',
    
    // Projects
    'projects.title': 'Featured Investment Opportunities',
    'projects.expectedROI': 'Expected ROI',
    'projects.fundingGoal': 'Funding Goal',
    'projects.invested': 'Invested',
    'projects.timeLeft': 'Time Left',
    'projects.viewDetails': 'View Details',
    'projects.investNow': 'Invest Now',
    
    // Footer
    'footer.about': 'About Riyada',
    'footer.ourTeam': 'Our Team',
    'footer.careers': 'Careers',
    'footer.compliance': 'Sharia Compliance',
    'footer.audits': 'Audits',
    'footer.certificates': 'Certificates',
    'footer.legal': 'Legal',
    'footer.terms': 'Terms of Service',
    'footer.privacy': 'Privacy Policy',
    'footer.support': 'Support',
    'footer.contact': 'Contact Us',
    'footer.faqs': 'FAQs',
    'footer.downloadApp': 'Download Mobile App',
    'footer.description': "Riyada is Egypt's leading Sharia-compliant real estate investment platform, providing transparent and profitable investment opportunities.",
    'footer.copyright': '© 2024 Riyada. All rights reserved.',
    
    // Common
    'common.egp': 'EGP',
    'common.readMore': 'Read More',
    'common.learnMore': 'Learn More',
    'common.getStarted': 'Get Started',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.investments': 'الفرص الاستثمارية',
    'nav.howItWorks': 'كيف يعمل',
    'nav.dashboard': 'لوحة التحكم',
    'nav.blog': 'المدونة',
    'nav.contact': 'تواصل معنا',
    'nav.login': 'تسجيل الدخول',
    'nav.register': 'إنشاء حساب',
    
    // Hero Section
    'hero.title': 'استثمر في العقارات المصرية',
    'hero.subtitle': 'حلال ومربح',
    'hero.description': 'اجعل أموالك تنمو من خلال الاستثمارات العقارية المتوافقة مع الشريعة الإسلامية بعوائد مضمونة وعمليات شفافة.',
    'hero.cta': 'ابدأ الاستثمار',
    'hero.learn': 'تعرف أكثر',
    
    // Stats
    'stats.totalInvested': 'إجمالي الاستثمارات',
    'stats.activeProjects': 'المشاريع النشطة',
    'stats.investors': 'المستثمرين السعداء',
    'stats.avgReturn': 'متوسط العائد',
    
    // How It Works
    'howItWorks.title': 'كيف يعمل الاستثمار بالمرابحة',
    'howItWorks.step1.title': 'اختر مشروعك', 
    'howItWorks.step1.desc': 'بعد تحميل التطبيق و التسجيل , تصفح مشاريعنا العقارية المختارة بعناية مع تحليل مفصل للعوائد',
    'howItWorks.step2.title': 'أكمل التحقق',
    'howItWorks.step2.desc': 'تحقق من هويتك وأكمل الوثائق اللازمة',
    'howItWorks.step3.title': 'استثمر بأمان',
    'howItWorks.step3.desc': 'استثمر ابتداءً من 50,0000 جنية بمعاملة آمنة ومتوافقة مع الشريعة',
    'howItWorks.step4.title': 'تتبع واربح',
    'howItWorks.step4.desc': 'راقب تقدم استثمارك واحصل على عوائد دورية عبر الأرباح المتوقعة المُضافة لمحفظتك الاستثمارية',
    'howItWorks.murabahaExplanation': 'المرابحة هي عقد بيع شرعي يتم فيه بيع السلعة بسعر التكلفة مضافاً إليه ربح معلوم ومتفق عليه مسبقاً. في الاستثمار العقاري، نشتري العقار "الأرض" ونبيعه للمطور بربح واضح ومتفق عليه. كما نشتري المواد الخام ونبيعها للمطور بربح واضح ومتفق عليه.',
    
    // Projects
    'projects.title': 'الفرص الاستثمارية المميزة',
    'projects.expectedROI': 'العائد المتوقع',
    'projects.fundingGoal': 'هدف التمويل',
    'projects.invested': 'تم الاستثمار',
    'projects.timeLeft': 'الوقت المتبقي',
    'projects.viewDetails': 'عرض التفاصيل',
    'projects.investNow': 'استثمر الآن',
    
    // Footer
    'footer.about': 'عن رياده',
    'footer.ourTeam': 'فريقنا',
    'footer.careers': 'الوظائف',
    'footer.compliance': 'التوافق الشرعي',
    'footer.audits': 'التدقيقات',
    'footer.certificates': 'الشهادات',
    'footer.legal': 'قانوني',
    'footer.terms': 'شروط الخدمة',
    'footer.privacy': 'سياسة الخصوصية',
    'footer.support': 'الدعم',
    'footer.contact': 'تواصل معنا',
    'footer.faqs': 'الأسئلة الشائعة',
    'footer.downloadApp': 'تحميل تطبيق الجوال',
    'footer.description': 'رياده هي منصة الاستثمار العقاري الرائدة في مصر المتوافقة مع الشريعة الإسلامية، توفر فرص استثمارية شفافة ومربحة.',
    'footer.copyright': '© 2024 رياده. جميع الحقوق محفوظة.',
    
    // Common
    'common.egp': 'ج.م',
    'common.readMore': 'اقرأ المزيد',
    'common.learnMore': 'تعرف أكثر',
    'common.getStarted': 'ابدأ الآن',
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Check localStorage for saved language, default to English
  const getInitialLanguage = (): Language => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('language');
      if (saved === 'ar') return { code: 'ar', dir: 'rtl' };
    }
    return { code: 'en', dir: 'ltr' };
  };

  const [language, setLanguage] = useState<Language>(getInitialLanguage());

  useEffect(() => {
    document.documentElement.setAttribute('dir', language.dir);
    document.documentElement.setAttribute('lang', language.code);
    if (typeof window !== 'undefined') {
      localStorage.setItem('language', language.code);
    }
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev.code === 'ar' 
      ? { code: 'en', dir: 'ltr' }
      : { code: 'ar', dir: 'rtl' }
    );
  };

  const t = (key: string): string => {
    // Fix: add index signature to allow string indexing
    const langTranslations = translations[language.code] as Record<string, string>;
    return langTranslations[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};