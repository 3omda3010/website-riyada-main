import React from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import { useNavigate } from "react-router-dom";
import {
  PlayIcon,
  ShieldCheckIcon,
  TrophyIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";
import { FaDownload } from "react-icons/fa6";

const HeroSection: React.FC = () => {
  const { language, t } = useLanguage();
  const isRTL = language.code === "ar";
  const navigate = useNavigate();

  const stats = [
    {
      label: t("stats.totalInvested"),
      value: "500M+",
      suffix: t("common.egp"),
      icon: CurrencyDollarIcon,
    },
    {
      label: t("stats.activeProjects"),
      value: "25+",
      suffix: "",
      icon: TrophyIcon,
    },
    {
      label: t("stats.investors"),
      value: "2,500+",
      suffix: "",
      icon: UserGroupIcon,
    },
    {
      label: t("stats.avgReturn"),
      value: "12%",
      suffix: "",
      icon: ShieldCheckIcon,
    },
  ];

  return (
    <section
      id="home"
      dir={isRTL ? "rtl" : "ltr"}
      className="relative min-h-screen flex items-center bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.03%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>

      {/* Decorative glow orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-navy-500 rounded-full filter blur-3xl animate-pulse-slow pointer-events-none"></div>
      <div
        className="absolute bottom-1/4 -right-32 w-80 h-80 bg-navy-600 rounded-full filter blur-3xl animate-pulse-slow pointer-events-none"
        style={{ animationDelay: "2s" }}
      ></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gold-500/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="relative w-full max-w-7xl mx-auto p-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left rtl:text-right">
            <div className="mb-6">
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium backdrop-blur-sm rtl:flex-row-reverse rtl:space-x-reverse space-x-2">
                <ShieldCheckIcon className="h-4 w-4 text-gold-400 rtl:ml-2 ltr:mr-2" />
                {isRTL ? "متوافق مع الشريعة الإسلامية" : "Sharia Compliant"}
              </span>
            </div>

            <h1
              className="text-4xl md:text-6xl font-bold text-white mb-4"
              style={{ fontFamily: "El Messiri, Cairo, sans-serif" }}
            >
              {t("hero.title")}
            </h1>
            <h2
              className="text-2xl md:text-3xl font-semibold text-gold-400 mb-6"
              style={{ fontFamily: "El Messiri, Cairo, sans-serif" }}
            >
              {t("hero.subtitle")}
            </h2>
            <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              {t("hero.description")}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row rtl:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => navigate("/app")}
                className="flex items-center justify-center bg-navy-500 hover:bg-navy-400 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg shadow-navy-900/50 ring-2 ring-navy-400/30"
              >
                <FaDownload className="h-5 w-5 rtl:ml-2 ltr:mr-2" />
                {isRTL ? "تحميل التطبيق" : "Download App"}
              </button>
              <button
                onClick={() => {
                  const howItWorksSection =
                    document.getElementById("how-it-works");
                  if (howItWorksSection) {
                    howItWorksSection.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="flex items-center justify-center border-2 border-white/40 text-white hover:bg-white/10 hover:border-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 group backdrop-blur-sm"
              >
                <PlayIcon className="h-5 w-5 rtl:ml-2 ltr:mr-2" />
                {t("hero.learn")}
              </button>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative animate-float">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10">
              <img
                src="https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
                alt="Modern Egyptian Architecture"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 via-navy-900/10 to-transparent"></div>

              {/* Floating Stats Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-xl p-4 shadow-2xl border border-white/50">
                <div className="grid grid-cols-2 gap-4">
                  {stats.slice(0, 2).map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="flex justify-center mb-2">
                        <div className="bg-navy-50 p-1.5 rounded-lg">
                          <stat.icon className="h-5 w-5 text-navy-500" />
                        </div>
                      </div>
                      <div className="text-xl font-bold text-navy-900">
                        {stat.value}{" "}
                        {stat.suffix && (
                          <span className="text-navy-500 text-sm">
                            {stat.suffix}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-gray-500 mt-0.5">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="flex justify-center mb-4">
                <div className="bg-white/10 group-hover:bg-navy-500/30 p-3 rounded-full transition-colors duration-300 border border-white/10">
                  <stat.icon className="h-8 w-8 text-gold-400" />
                </div>
              </div>
              <div className="text-3xl font-bold text-white mb-1 flex justify-center items-baseline gap-1">
                {stat.value}
                {stat.suffix && (
                  <span className="text-gold-400 text-lg">{stat.suffix}</span>
                )}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 flex justify-center">
          <button
            onClick={() =>
              document
                .getElementById("how-it-works")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="flex flex-col items-center gap-1 text-white/40 hover:text-white/70 transition-colors group"
            aria-label="Scroll down"
          >
            <span className="text-xs tracking-widest uppercase">
              {isRTL ? "تمرير" : "Scroll"}
            </span>
            <ChevronDownIcon className="h-5 w-5 animate-bounce-down" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
