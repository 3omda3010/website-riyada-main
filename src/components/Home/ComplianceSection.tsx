import React, { useState } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import {
  ShieldCheckIcon,
  DocumentTextIcon,
  AcademicCapIcon,
  StarIcon,
} from "@heroicons/react/24/outline";

const ComplianceSection: React.FC = () => {
  const { language } = useLanguage();
  const isArabic = language.code === "ar";

  const [showFatwaPopup, setShowFatwaPopup] = useState(false);

  const certifications = [
    {
      icon: ShieldCheckIcon,
      title: isArabic ? "شهادة الأزهر الشريف" : "Al-Azhar Certification",
      description: isArabic
        ? "معتمد من دار الإفتاء المصرية والأزهر الشريف"
        : "Certified by Egyptian Dar Al-Ifta and Al-Azhar",
    },
    {
      icon: DocumentTextIcon,
      title: isArabic ? "ترخيص الهيئة العامة للرقابة المالية" : "EFSA Licensed",
      description: isArabic
        ? "مرخص من الهيئة العامة للرقابة المالية المصرية"
        : "Licensed by Egyptian Financial Supervisory Authority",
    },
    {
      icon: AcademicCapIcon,
      title: isArabic ? "هيئة رقابة شرعية" : "Sharia Supervisory Board",
      description: isArabic
        ? "هيئة رقابة شرعية مستقلة من كبار العلماء"
        : "Independent Sharia supervisory board of senior scholars",
    },
    {
      icon: StarIcon,
      title: isArabic ? "شهادة الجودة ISO" : "ISO Quality Certification",
      description: isArabic
        ? "معايير الجودة الدولية في الخدمات المالية"
        : "International quality standards in financial services",
    },
  ];

  return (
    <>
      <section className="py-20 bg-navy-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Heading */}
          <div className={`text-center mb-16 ${isArabic ? "rtl" : "ltr"}`}>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4 section-title">
              {isArabic ? "الشهادات والتراخيص" : "Certifications & Licenses"}
            </h2>

            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              {isArabic
                ? "نلتزم بأعلى معايير الشفافية والتوافق مع الشريعة الإسلامية"
                : "We maintain the highest standards of transparency and Sharia compliance"}
            </p>

            <div className="w-24 h-1 bg-gradient-to-r from-navy-400 via-navy-500 to-navy-600 mx-auto rounded-full mt-4"></div>
          </div>

          {/* Certifications Grid */}
          <div
            className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 ${
              isArabic ? "rtl" : "ltr"
            }`}
          >
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-transparent hover:border-navy-500 group"
              >
                <div className="bg-navy-50 group-hover:bg-navy-100 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4 transition-colors">
                  <cert.icon className="h-8 w-8 text-navy-600" />
                </div>

                <h3 className="text-lg font-bold text-navy-900 mb-3 section-title">
                  {cert.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed">
                  {cert.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Fatwa Button */}
        <button
          onClick={() => setShowFatwaPopup(true)}
          className={`fixed top-1/2 z-50 -translate-y-1/2 ${
            isArabic ? "left-0 rounded-r-2xl" : "right-0 rounded-l-2xl"
          } bg-gradient-to-b from-navy-500 to-navy-600 text-white px-4 py-5 shadow-2xl hover:scale-105 transition-all duration-300`}
        >
          <div className="flex flex-col items-center gap-2">
            <ShieldCheckIcon className="h-7 w-7" />
            <span className="text-sm font-bold rotate-180 [writing-mode:vertical-rl]">
              {isArabic ? "الفتوى" : "FATWA"}
            </span>
          </div>
        </button>
      </section>

      {/* Popup */}
      {showFatwaPopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <div
            className={`relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden ${
              isArabic ? "rtl text-right" : "ltr"
            }`}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-navy-500 to-navy-600 p-8 text-white">
              <ShieldCheckIcon className="h-14 w-14 mb-4" />

              <h3 className="text-3xl font-bold mb-2">
                {isArabic ? "الفتوى الشرعية" : "Sharia Fatwa"}
              </h3>

              <p className="text-white/90">
                {isArabic
                  ? "اعتماد رسمي للتوافق مع أحكام الشريعة الإسلامية"
                  : "Official approval for full Sharia compliance"}
              </p>
            </div>

            {/* Content */}
            <div className="p-8">
              <div className="bg-gold-50 border border-gold-200 rounded-2xl p-5 mb-6">
                <h4 className="font-bold text-navy-900 mb-3 text-lg">
                  {isArabic ? "رقم الفتوى: 2024/001" : "Fatwa Number: 2024/001"}
                </h4>

                <p className="text-gray-700 leading-relaxed">
                  {isArabic
                    ? "تم اعتماد آلية الاستثمار العقاري بالمرابحة من قبل دار الإفتاء المصرية وهيئة الرقابة الشرعية بالأزهر الشريف بعد مراجعة كاملة للعقود وآليات التمويل."
                    : "The Murabaha real estate investment mechanism has been approved by Egyptian Dar Al-Ifta and reviewed by the Al-Azhar Sharia supervisory board after full examination of contracts and financing structures."}
                </p>
              </div>

              {/* Authority */}
              <div className="flex items-center gap-4 bg-gray-50 rounded-2xl p-4">
                <img
                  src="https://images.pexels.com/photos/7947663/pexels-photo-7947663.jpeg?auto=compress&cs=tinysrgb&w=100&h=100"
                  alt="Al-Azhar Seal"
                  className="w-20 h-20 rounded-xl object-cover"
                />

                <div>
                  <p className="font-bold text-navy-900 text-lg">
                    {isArabic ? "الأزهر الشريف" : "Al-Azhar Al-Sharif"}
                  </p>

                  <p className="text-gray-600">
                    {isArabic
                      ? "مُعتمد ومُوثق رسميًا"
                      : "Officially Certified & Verified"}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-8 text-center">
                <button
                  onClick={() => setShowFatwaPopup(false)}
                  className="bg-gradient-to-r from-navy-500 to-navy-600 text-white px-8 py-3 rounded-xl font-semibold hover:opacity-90 transition"
                >
                  {isArabic ? "إغلاق" : "Close"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ComplianceSection;
