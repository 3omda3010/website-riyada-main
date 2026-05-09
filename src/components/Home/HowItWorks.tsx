import React from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import { useNavigate } from "react-router-dom";
import {
  MagnifyingGlassIcon,
  DocumentCheckIcon,
  ShieldCheckIcon,
  ChartBarIcon,
  DevicePhoneMobileIcon,
} from "@heroicons/react/24/outline";
import { FaDownload } from "react-icons/fa6";

const HowItWorks: React.FC = () => {
  const { language, t } = useLanguage();
  const navigate = useNavigate();

  const steps = [
    {
      icon: MagnifyingGlassIcon,
      title: t("howItWorks.step1.title"),
      description: t("howItWorks.step1.desc"),
      color: "bg-gradient-to-br from-gold-500 to-gold-600",
    },
    {
      icon: DocumentCheckIcon,
      title: t("howItWorks.step2.title"),
      description: t("howItWorks.step2.desc"),
      color: "bg-gradient-to-br from-gold-500 to-gold-600",
    },
    {
      icon: ShieldCheckIcon,
      title: t("howItWorks.step3.title"),
      description: t("howItWorks.step3.desc"),
      color: "bg-gradient-to-br from-gold-500 to-gold-600",
    },
    {
      icon: ChartBarIcon,
      title: t("howItWorks.step4.title"),
      description: t("howItWorks.step4.desc"),
      color: "bg-gradient-to-br from-gold-500 to-gold-600",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4 section-title">
            {t("howItWorks.title")}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-navy-400 to-navy-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Gradient Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-navy-300 to-navy-100 transform translate-x-0 -translate-y-1/2 z-0"></div>
              )}

              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 relative z-10 border border-transparent hover:border-navy-100 group">
                <div className="text-center">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 ${step.color} rounded-full text-white mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <step.icon className="h-8 w-8" />
                  </div>
                  <div className="absolute -top-3 -right-3 bg-navy-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold shadow-md">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-bold text-navy-900 mb-4 section-title">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="md:flex gap-5 mt-12 justify-center">
          {/* Murabaha Explanation */}
          <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-navy-900 mb-4 section-title">
                  {language.code === "ar"
                    ? "ما هي المرابحة؟"
                    : "What is Murabaha?"}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {t("howItWorks.murabahaExplanation")}
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-navy-500 rounded-full flex-shrink-0"></div>
                    <span className="text-gray-700">
                      {language.code === "ar"
                        ? "شفافية كاملة في التسعير"
                        : "Complete pricing transparency"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-navy-500 rounded-full flex-shrink-0"></div>
                    <span className="text-gray-700">
                      {language.code === "ar"
                        ? "عوائد ثابتة ومضمونة"
                        : "Fixed and guaranteed returns"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-navy-500 rounded-full flex-shrink-0"></div>
                    <span className="text-gray-700">
                      {language.code === "ar"
                        ? "توافق كامل مع الشريعة الإسلامية"
                        : "Full Sharia compliance"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600&h=400"
                  alt="Islamic Finance"
                  className="w-full h-64 object-cover rounded-xl shadow-md"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/40 via-transparent to-transparent rounded-xl"></div>
              </div>
            </div>
          </div>

          <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-navy-900 mb-4 section-title">
                  {language.code === "ar"
                    ? "ما هي  المشاركة العقارية"
                    : "What is Murabaha?"}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {t("howItWorks.murabahaExplanation")}
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-navy-500 rounded-full flex-shrink-0"></div>
                    <span className="text-gray-700">
                      {language.code === "ar"
                        ? "شفافية كاملة في التسعير"
                        : "Complete pricing transparency"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-navy-500 rounded-full flex-shrink-0"></div>
                    <span className="text-gray-700">
                      {language.code === "ar"
                        ? "عوائد ثابتة ومضمونة"
                        : "Fixed and guaranteed returns"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-navy-500 rounded-full flex-shrink-0"></div>
                    <span className="text-gray-700">
                      {language.code === "ar"
                        ? "توافق كامل مع الشريعة الإسلامية"
                        : "Full Sharia compliance"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600&h=400"
                  alt="Islamic Finance"
                  className="w-full h-64 object-cover rounded-xl shadow-md"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/40 via-transparent to-transparent rounded-xl"></div>
              </div>
            </div>
          </div>
        </div>
        {/* App Download CTA */}
        <div className="mt-16 bg-gradient-to-r from-navy-600 to-navy-800 rounded-2xl p-8 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                <DevicePhoneMobileIcon className="h-6 w-6 mr-2 rtl:ml-2" />
                {language.code === "ar"
                  ? "تطبيق رياده للجوال"
                  : "Riyada Mobile App"}
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                {language.code === "ar"
                  ? "احصل على تجربة استثمارية متكاملة في جيبك. تطبيق رياده يتيح لك إدارة استثماراتك العقارية المتوافقة مع الشريعة الإسلامية بكل سهولة وأمان."
                  : "Get a complete investment experience in your pocket. Riyada app allows you to manage your Sharia-compliant real estate investments with ease and security."}
              </p>
              <button
                onClick={() => navigate("/app")}
                className="bg-gold-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gold-600 transition-colors flex items-center gap-4"
              >
                <FaDownload className="h-5 w-5 mr-2" />
                {language.code === "ar" ? "تحميل التطبيق" : "Download App"}
              </button>
            </div>
            <div className="flex justify-center">
              <div className="relative w-48 h-96 bg-navy-900 rounded-[32px] border-4 border-gray-700 shadow-2xl overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-6 bg-black rounded-t-[28px] flex justify-center items-end pb-1">
                  <div className="w-16 h-1 bg-gray-700 rounded-full"></div>
                </div>
                <div className="w-full h-full pt-6 bg-gradient-to-b from-navy-800 to-navy-900">
                  {/* App Screen Mockup */}
                  <div className="p-3">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <div className="text-xs text-gray-400">
                          {language.code === "ar" ? "مرحباً" : "Welcome"}
                        </div>
                        <div className="text-white text-sm font-bold">
                          {language.code === "ar"
                            ? "أحمد محمد"
                            : "Ahmed Mohamed"}
                        </div>
                      </div>
                      <div className="w-8 h-8 bg-navy-500 rounded-full flex items-center justify-center">
                        <span
                          className="text-white text-sm font-bold"
                          style={{
                            fontFamily: "El Messiri, Cairo, sans-serif",
                          }}
                        >
                          ر
                        </span>
                      </div>
                    </div>

                    {/* Balance Card */}
                    <div className="bg-gradient-to-r from-navy-600 to-navy-700 rounded-lg p-3 mb-4">
                      <div className="text-xs text-gray-300 mb-1">
                        {language.code === "ar"
                          ? "الرصيد الحالي"
                          : "Current Balance"}
                      </div>
                      <div className="text-lg font-bold text-white mb-1">
                        769,900 {language.code === "ar" ? "ج.م" : "EGP"}
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-300">
                          {language.code === "ar"
                            ? "استثمارات: 4"
                            : "Investments: 4"}
                        </span>
                        <span className="text-green-400">+12.5%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
