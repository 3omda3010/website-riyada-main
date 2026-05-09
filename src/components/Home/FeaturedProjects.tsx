import React, { useState, useEffect } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import { Project } from "../../types";
import {
  MapPinIcon,
  ClockIcon,
  LockClosedIcon,
} from "@heroicons/react/24/outline";

interface ApiProject {
  id: string;
  title: string;
  description: string;
  location: {
    address: string;
    city: string;
    governorate: string;
    latitude: number;
    longitude: number;
  };
  expectedROI: number | string;
  totalFundingRequired: number | string;
  currentFunding: number | string;
  status: string;
  riskLevel: string;
  projectDuration: number | string;
  images?: string[];
}

const FeaturedProjects: React.FC = () => {
  const { language, t } = useLanguage();
  const [projects, setProjects] = useState<Project[]>([]);
  console.log(projects);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFeaturedProjects = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `${import.meta.env.VITE_BACKEND_URL || "http://localhost:3000"}/api/projects/public/featured`,
        );
        if (!response.ok) throw new Error("Failed to fetch projects");

        const data = await response.json();
        console.log(data);
        // Map API response to component's expected format
        const mappedProjects: Project[] = data.map((project: ApiProject) => {
          // Extract location display name from city and governorate
          const locationName = `${project.location.city}, ${project.location.governorate}`;
          const locationNameAr = locationName; // Arabic is already in the API response

          return {
            id: project.id,
            title: project.title,
            titleAr: project.title, // API doesn't have Arabic titles yet
            location: locationName,
            locationAr: locationNameAr,
            expectedROI: Number(project.expectedROI) || 0,
            fundingGoal: Number(project.totalFundingRequired) || 0,
            currentFunding: Number(project.currentFunding) || 0,
            status: project.status || "ACTIVE", // Use actual ProjectStatus enum value
            image: project.images
              ? `${import.meta.env.VITE_BACKEND_URL || "http://localhost:3000"}/${project.images[0]}`
              : "https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=800&h=600",
            description: project.description || "",
            descriptionAr: project.description || "", // API doesn't have Arabic descriptions yet
            developer: "Developer", // Not in API response
            timeline: `${project.projectDuration || 0} months`,
            murabahaTerm: "24 months", // Not in API response
            riskLevel: project.riskLevel?.toLowerCase() || "medium",
          };
        });

        setProjects(mappedProjects);
        setError(null);
      } catch (err) {
        console.error("Error fetching projects:", err);
        setError(
          err instanceof Error ? err.message : "Failed to load projects",
        );
        // Fallback to empty state
        setProjects([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProjects();
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "EGP",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    const statusLower = status?.toLowerCase() || "";
    switch (statusLower) {
      case "active":
      case "funded":
        return "bg-green-100 text-green-800";
      case "pending_review":
      case "approved":
        return "bg-yellow-100 text-yellow-800";
      case "in_progress":
        return "bg-blue-100 text-blue-800";
      case "completed":
        return "bg-purple-100 text-purple-800";
      case "draft":
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: string) => {
    const statusLower = status?.toLowerCase() || "";
    switch (statusLower) {
      case "draft":
        return language.code === "ar" ? "مسودة" : "Draft";
      case "pending_review":
        return language.code === "ar" ? "قيد المراجعة" : "Pending Review";
      case "approved":
        return language.code === "ar" ? "معتمد" : "Approved";
      case "active":
        return language.code === "ar"
          ? "مفتوح للاستثمار"
          : "Open for Investment";
      case "funded":
        return language.code === "ar" ? "ممول" : "Funded";
      case "in_progress":
        return language.code === "ar" ? "قيد التنفيذ" : "In Progress";
      case "completed":
        return language.code === "ar" ? "مكتمل" : "Completed";
      case "rejected":
        return language.code === "ar" ? "مرفوض" : "Rejected";
      default:
        return status;
    }
  };

  return (
    <section id="investments" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4 section-title">
            {language.code === "ar"
              ? "الفرص الاستثمارية المميزة"
              : "Featured Investment Opportunities"}
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-6">
            {language.code === "ar"
              ? "تصفح الفرص الاستثمارية بكل سهولة"
              : "Browse investment opportunities with ease"}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-navy-400 to-navy-600 mx-auto rounded-full"></div>
        </div>

        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-navy-500"></div>
              <p className="mt-4 text-gray-600">
                {language.code === "ar"
                  ? "جاري التحميل..."
                  : "Loading projects..."}
              </p>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
            <p className="text-red-800">
              {language.code === "ar"
                ? "خطأ في تحميل المشاريع"
                : "Error loading projects"}
              : {error}
            </p>
          </div>
        )}

        {!loading && projects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                onClick={() => {
                  window.location.href =
                    "https://app.riyadainvest.com/investor/opportunities";
                }}
                key={project.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative">
                  <img
                    src={project.image}
                    alt={
                      language.code === "ar" ? project.titleAr : project.title
                    }
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}
                    >
                      {getStatusText(project.status)}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1">
                      <span className="text-sm font-bold text-navy-900">
                        {project.expectedROI}%{" "}
                        {language.code === "ar" ? "عائد" : "ROI"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-navy-900 mb-2 section-title">
                    {language.code === "ar" ? project.titleAr : project.title}
                  </h3>

                  <div className="flex items-center text-gray-600 mb-4">
                    <MapPinIcon className="h-4 w-4 mr-1" />
                    <span className="text-sm">
                      {language.code === "ar"
                        ? project.locationAr
                        : project.location}
                    </span>
                  </div>

                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {language.code === "ar"
                      ? project.descriptionAr
                      : project.description}
                  </p>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">
                        {t("projects.fundingGoal")}
                      </span>
                      <span className="text-sm font-semibold text-navy-900">
                        {formatCurrency(project.fundingGoal)}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">
                        {t("projects.invested")}
                      </span>
                      <span className="text-sm font-semibold text-navy-900">
                        {formatCurrency(project.currentFunding)}
                      </span>
                    </div>

                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-navy-400 to-navy-600 h-2 rounded-full transition-all duration-500"
                        style={{
                          width: `${(project.currentFunding / project.fundingGoal) * 100}%`,
                        }}
                      ></div>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">
                        {Math.round(
                          (project.currentFunding / project.fundingGoal) * 100,
                        )}
                        % {language.code === "ar" ? "مكتمل" : "completed"}
                      </span>
                      <div className="flex items-center text-gray-600">
                        <ClockIcon className="h-4 w-4 mr-1" />
                        <span>{project.timeline}</span>
                      </div>
                    </div>
                  </div>

                  <div
                    className="absolute inset-0 flex flex-col pointer-events-auto cursor-pointer"
                    // onClick={() => navigate('/login')}
                  >
                    {/* Top part - keep image visible */}
                    <div className="h-48"></div>

                    {/* Bottom part - even more transparent blur overlay for project details */}
                    <div className="flex-1 bg-navy-900/60 backdrop-blur-sm flex items-center justify-center">
                      <div className="text-center px-4">
                        <LockClosedIcon className="h-12 w-12 text-gold-500 mx-auto mb-5" />
                        <h4 className="text-white text-xl font-semibold mb-4">
                          {language.code === "ar"
                            ? "قم بإنشاء حساب أو تسجيل دخول لعرض التفاصيل"
                            : "Create an account or login to view details"}
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && projects.length === 0 && !error && (
          <div className="text-center py-20">
            <p className="text-gray-600 text-lg">
              {language.code === "ar"
                ? "لا توجد مشاريع متاحة حالياً"
                : "No projects available at the moment"}
            </p>
          </div>
        )}

        <div className="text-center mt-12">
          <button
            onClick={() => {
              window.location.href =
                "https://app.riyadainvest.com/investor/opportunities";
            }}
            className="border-2 border-navy-500 text-navy-600 px-8 py-3 rounded-lg font-semibold hover:bg-navy-500 hover:text-white transition-all duration-300"
          >
            {language.code === "ar" ? "عرض جميع المشاريع" : "View All Projects"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
