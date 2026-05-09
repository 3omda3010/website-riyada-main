import React from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import { StarIcon } from "@heroicons/react/24/solid";

const TestimonialsSection: React.FC = () => {
  const { language } = useLanguage();

  const handleStartInvesting = () => {
    window.location.href = "https://app.riyadainvest.com/";
  };

  const testimonials = [
    {
      id: 1,
      name: language.code === "ar" ? "أحمد محمد" : "Ahmed Mohamed",
      role: language.code === "ar" ? "مستثمر" : "Investor",
      content:
        language.code === "ar"
          ? "استثمرت في مشروع العاصمة الجديدة وحققت عوائد ممتازة. الشفافية والالتزام بالشريعة جعلني أثق في رياده بشكل كامل."
          : "I invested in the New Capital project and achieved excellent returns. The transparency and Sharia compliance made me trust Riyada completely.",
      rating: 5,
      investment: language.code === "ar" ? "500,000 ج.م" : "EGP 500,000",
      returns: "12.5%",
    },
    {
      id: 2,
      name: language.code === "ar" ? "فاطمة عبد الله" : "Fatma Abdullah",
      role: language.code === "ar" ? "مستثمرة" : "Investor",
      content:
        language.code === "ar"
          ? "منصة رائعة وسهلة الاستخدام. تتبع الاستثمارات والحصول على العوائد أصبح سهلاً جداً. أنصح بها بشدة."
          : "Amazing platform and easy to use. Tracking investments and receiving returns has become very easy. I highly recommend it.",
      rating: 5,
      investment: language.code === "ar" ? "1,200,000 ج.م" : "EGP 1,200,000",
      returns: "14.2%",
    },
    {
      id: 3,
      name: language.code === "ar" ? "محمد عبد الرحمن" : "Mohamed Abdel Rahman",
      role: language.code === "ar" ? "مستثمر" : "Investor",
      content:
        language.code === "ar"
          ? "الخدمة المتميزة وفريق العمل المحترف جعلني أستثمر في عدة مشاريع. النتائج فاقت توقعاتي بكثير."
          : "The excellent service and professional team made me invest in several projects. The results exceeded my expectations greatly.",
      rating: 5,
      investment: language.code === "ar" ? "800,000 ج.م" : "EGP 800,000",
      returns: "13.8%",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4 section-title">
            {language.code === "ar" ? "آراء عملائنا" : "What Our Clients Say"}
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            {language.code === "ar"
              ? "اكتشف تجارب المستثمرين الناجحين مع منصة رياده"
              : "Discover the experiences of successful investors with Riyada platform"}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-navy-400 to-navy-600 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-xl hover:border-navy-200 transition-all duration-300 transform hover:-translate-y-1 relative"
            >
              {/* Quote decoration */}
              <div className="absolute top-4 rtl:left-4 ltr:right-4 text-6xl leading-none text-navy-100 font-serif select-none pointer-events-none">
                “
              </div>

              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <StarIcon key={i} className="h-4 w-4 text-gold-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 mb-6 leading-relaxed text-sm">
                “{testimonial.content}”
              </p>

              {/* Investment Stats */}
              <div className="bg-navy-50 rounded-lg p-3 mb-5 flex justify-between items-center">
                <div>
                  <p className="text-xs text-gray-500">
                    {language.code === "ar" ? "الاستثمار" : "Investment"}
                  </p>
                  <p className="font-semibold text-navy-900 text-sm">
                    {testimonial.investment}
                  </p>
                </div>
                <div className="w-px h-8 bg-navy-200"></div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">
                    {language.code === "ar" ? "العائد" : "Returns"}
                  </p>
                  <p className="font-semibold text-green-600 text-sm">
                    {testimonial.returns}
                  </p>
                </div>
              </div>

              {/* User Info */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-navy-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-sm font-bold">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-navy-900 text-sm">
                    {testimonial.name}
                  </h4>
                  <p className="text-xs text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-[#D4AF37] rounded-2xl p-8 text-center relative overflow-hidden">
          {" "}
          {/* Subtle pattern */}
          <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_50%_50%,_white_1px,_transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
          <h3
            className="text-2xl md:text-3xl font-bold mb-3 text-white relative z-10"
            style={{ fontFamily: "El Messiri, Cairo, sans-serif" }}
          >
            {language.code === "ar"
              ? "انضم إلى المستثمرين الناجحين"
              : "Join Our Successful Investors"}
          </h3>
          <p className="text-white mb-6 max-w-2xl mx-auto text-sm relative z-10">
            {language.code === "ar"
              ? "ابدأ رحلتك الاستثمارية معنا ابتداءًا من 50,000 جنيه واحصل على عوائد مضمونة ومتوافقة مع الشريعة الإسلامية"
              : "Start your investment journey with us and get guaranteed returns that are Sharia compliant"}
          </p>
          <button
            onClick={handleStartInvesting}
            className="bg-navy-500 hover:bg-navy-400 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg shadow-navy-900/50 relative z-10"
          >
            {language.code === "ar"
              ? "ابدأ الاستثمار الآن"
              : "Start Investing Now"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
