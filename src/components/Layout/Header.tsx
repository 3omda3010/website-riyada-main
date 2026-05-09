import React, { useState } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import { useNavigate } from "react-router-dom";
import {
  Bars3Icon,
  XMarkIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/outline";

const Header: React.FC = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isRTL = language.code === "ar";
  const navigate = useNavigate();

  const navigation = [
    { name: t("nav.home"), href: "/" },
    { name: t("nav.investments"), href: "/#investments" },
    { name: t("nav.howItWorks"), href: "/#how-it-works" },
    { name: t("nav.blog"), href: "/blog" },
    { name: t("nav.contact"), href: "/contact" }, // Updated to direct link
  ];

  const scrollToSection = (href: string) => {
    setIsMenuOpen(false);
    if (href.startsWith("/#")) {
      // For anchor links on home page, navigate to home then scroll
      navigate("/");
      setTimeout(() => {
        const id = href.split("#")[1];
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 200);
    } else {
      navigate(href);
    }
  };

  // const handleAdminClick = () => navigate('/admin');
  const handleLoginClick = () =>
    (window.location.href = "https://app.riyadainvest.com/");
  const handleRegisterClick = () =>
    (window.location.href = "https://app.riyadainvest.com/register");

  return (
    <header
      className="bg-white shadow-sm sticky top-0 z-50"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className="flex items-center cursor-pointer"
            onClick={() => scrollToSection("/#home")}
          >
            <div className="flex-shrink-0 flex items-center">
              <div className="w-10 h-10 bg-navy-500 rounded-lg flex items-center justify-center">
                <span
                  className="text-white text-xl font-bold"
                  style={{ fontFamily: "El Messiri, Cairo, sans-serif" }}
                >
                  {isRTL ? "ر" : "R"}
                </span>
              </div>
              <span
                className="text-2xl font-bold text-navy-700 rtl:mr-3 ltr:ml-3"
                style={{ fontFamily: "El Messiri, Cairo, sans-serif" }}
              >
                {isRTL ? "ريادة" : "Riyada"}
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex rtl:space-x-reverse space-x-8">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="text-gray-700 hover:text-navy-600 px-3 py-2 text-sm font-medium transition-colors rounded hover:bg-gray-50"
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center rtl:space-x-reverse space-x-4">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="flex items-center rtl:space-x-reverse space-x-1 text-gray-700 hover:text-navy-600 transition-colors px-2 py-1 rounded hover:bg-gray-50"
            >
              <GlobeAltIcon className="h-5 w-5" />
              <span className="text-sm font-medium">
                {isRTL ? "EN" : "عربي"}
              </span>
            </button>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center rtl:space-x-reverse space-x-2">
              {/* <button
                onClick={handleAdminClick}
                className="text-gray-600 hover:text-navy-700 px-3 py-2 text-sm font-medium rounded hover:bg-gray-100 transition-colors"
              >
                {isRTL ? 'إدارة' : 'Admin'}
              </button> */}
              <button
                onClick={handleLoginClick}
                className="text-navy-600 hover:text-navy-700 px-3 py-2 text-sm font-medium rounded hover:bg-navy-50 transition-colors"
              >
                {t("nav.login")}
              </button>
              <button
                onClick={handleRegisterClick}
                className="bg-navy-600 text-white hover:bg-navy-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                {t("nav.register")}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-md hover:bg-gray-100"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <XMarkIcon className="h-6 w-6 text-gray-700" />
              ) : (
                <Bars3Icon className="h-6 w-6 text-gray-700" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-navy-600 hover:bg-gray-50 rounded"
                >
                  {item.name}
                </button>
              ))}
              <div className="border-t border-gray-200 pt-4 mt-4 space-y-2">
                {/* <button
                  onClick={handleAdminClick}
                  className="block px-3 py-2 text-base font-medium text-gray-600 hover:bg-gray-50 w-full text-left rounded"
                >
                  {isRTL ? 'إدارة' : 'Admin'}
                </button> */}
                <button
                  onClick={handleLoginClick}
                  className="block px-3 py-2 text-base font-medium text-navy-600 hover:bg-gray-50 w-full text-left rounded"
                >
                  {t("nav.login")}
                </button>
                <button
                  onClick={handleRegisterClick}
                  className="block px-3 py-2 text-base font-medium bg-navy-600 text-white rounded-lg mx-3 mt-2 text-center hover:bg-navy-700 transition-colors"
                >
                  {t("nav.register")}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
