import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { LanguageProvider } from "./contexts/LanguageContext";
import { SettingsProvider } from "./contexts/SettingsContext";
import Header from "./components/Layout/Header";
import Footer from "./components/Layout/Footer";
import { useEffect, lazy, Suspense } from "react";

const HomePage = lazy(() => import("./pages/HomePage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));
const AppDownloadPage = lazy(() => import("./pages/AppDownloadPage"));
const BlogPage = lazy(() => import("./pages/blog/BlogPage"));
const BlogDetailPage = lazy(() => import("./pages/blog/BlogDetailPage"));
const PrivacyPolicyPage = lazy(() => import("./pages/legal/privacy"));
const TermsPage = lazy(() => import("./pages/legal/terms"));
const AboutPage = lazy(() => import("./pages/about/AboutPage"));
const TeamPage = lazy(() => import("./pages/about/TeamPage"));
const CareersPage = lazy(() => import("./pages/about/CareersPage"));
const ContactPage = lazy(() => import("./pages/support/ContactPage"));
const FAQPage = lazy(() => import("./pages/support/FAQPage"));
// const CompliancePage = lazy(() => import("./pages/Sharia/CompliancePage"));
// const AuditsPage = lazy(() => import("./pages/Sharia/AuditsPage"));
// const CertificatesPage = lazy(() => import("./pages/Sharia/CertificatesPage"));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <LanguageProvider>
      <SettingsProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div className="min-h-screen bg-white">
            <Header />
            <main>
              <Suspense
                fallback={<div className="py-12 text-center">Loading...</div>}
              >
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/app" element={<AppDownloadPage />} />

                  {/* Blog routes */}
                  <Route path="/blog" element={<BlogPage />} />
                  <Route path="/blog/:id" element={<BlogDetailPage />} />

                  <Route path="/privacy" element={<PrivacyPolicyPage />} />
                  <Route path="/terms" element={<TermsPage />} />

                  {/* About section routes */}
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/team" element={<TeamPage />} />
                  <Route path="/careers" element={<CareersPage />} />

                  {/* Compliance section routes */}
                  {/* <Route path="/compliance" element={<CompliancePage />} />
                  <Route path="/audits" element={<AuditsPage />} />
                  <Route path="/certificates" element={<CertificatesPage />} /> */}

                  {/* Support section routes */}
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/faq" element={<FAQPage />} />

                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </SettingsProvider>
    </LanguageProvider>
  );
}

export default App;
