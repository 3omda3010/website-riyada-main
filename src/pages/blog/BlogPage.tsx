import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../../contexts/LanguageContext";
import { useNavigate } from "react-router-dom";
import { fetchBlogPosts } from "../../data/blogs";
import {
  CalendarIcon,
  ClockIcon,
  UserIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import { BlogPost } from "../../types";

const BlogPage: React.FC = () => {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const isRTL = language.code === "ar";
  const [searchTerm, setSearchTerm] = useState("");
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPosts = async () => {
      setLoading(true);
      try {
        const result = await fetchBlogPosts();

        // Guard: ensure we always store an array
        if (Array.isArray(result)) {
          setPosts(result);
        } else if (result && Array.isArray((result as any).data)) {
          // Handle { data: [...] } shaped responses
          setPosts((result as any).data);
        } else {
          console.warn("fetchBlogPosts returned unexpected shape:", result);
          setPosts([]);
        }
      } catch (error) {
        console.error("Error loading posts:", error);
        setPosts([]); // ← also important: reset to [] on error, not leave stale state
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, []);

  // Use the first two posts as featured
  const featuredPosts = posts.slice(0, 2);

  // Filter posts based on search and category
  const filteredPosts = (posts || []).filter((post: BlogPost) => {
    const title = post.name[language.code];
    const excerpt = post.description[language.code];

    const matchesSearch =
      searchTerm === "" ||
      title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      excerpt.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesSearch;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const,
      },
    },
  };

  // Dummy date and readTime since BlogPost does not have them
  const formatDate = (_dateString?: string) => {
    const date = new Date();
    return language.code === "ar"
      ? date.toLocaleDateString("ar-EG", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : date.toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        });
  };

  const handlePostClick = (postId: string) => {
    navigate(`/blog/${postId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-navy-50 to-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-500 mx-auto mb-4"></div>
          <p className="text-gray-600">
            {language.code === "ar"
              ? "جاري تحميل المقالات..."
              : "Loading articles..."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-gradient-to-b from-navy-50 to-white py-20 min-h-screen"
      dir={isRTL ? "rtl" : "ltr"}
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
            {language.code === "ar" ? "مدونة رياده" : "Riyada Blog"}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {language.code === "ar"
              ? "اكتشف أحدث المقالات والنصائح في عالم الاستثمار العقاري وريادة الأعمال"
              : "Discover the latest articles and insights in real estate investment and entrepreneurship"}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-500 to-gold-300 mx-auto rounded-full mt-6"></div>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-12"
        >
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder={
                  language.code === "ar"
                    ? "ابحث في المقالات..."
                    : "Search articles..."
                }
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
              />
            </div>
          </div>
        </motion.div>

        {/* Featured Posts */}
        {featuredPosts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-navy-900 mb-8">
              {language.code === "ar"
                ? "المقالات المميزة"
                : "Featured Articles"}
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredPosts.map((post: BlogPost, index: number) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  onClick={() => handlePostClick(post.id)}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-2xl"
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={`${import.meta.env.VITE_BACKEND_URL}/api/file/assets?path=${post.img}`}
                      alt={post.name[language.code]}
                      className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center text-sm text-gray-500 mb-3">
                      <CalendarIcon className="w-4 h-4 ltr:mr-2 rtl:ml-2" />
                      {formatDate(post.createdAt)}
                      <ClockIcon className="w-4 h-4 ltr:ml-4 ltr:mr-2 rtl:mr-4 rtl:ml-2" />
                      5 {language.code === "ar" ? "دقائق" : "min read"}
                    </div>
                    <h3 className="text-xl font-bold text-navy-900 mb-3 line-clamp-2">
                      {post.name[language.code]}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {post.description[language.code]}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-500">
                        <UserIcon className="w-4 h-4 rtl:mr-0 rtl:ml-2" />
                        {language.code === "ar" ? "ريادة" : "Riyada"}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        )}

        {/* All Posts */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <h2 className="text-3xl font-bold text-navy-900 mb-8">
            {language.code === "ar" ? "جميع المقالات" : "All Articles"}
          </h2>

          {filteredPosts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-gray-500">
                {language.code === "ar"
                  ? "لم يتم العثور على مقالات"
                  : "No articles found"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post: BlogPost) => (
                <motion.article
                  key={post.id}
                  variants={itemVariants}
                  onClick={() => handlePostClick(post.id)}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-2xl"
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={`${import.meta.env.VITE_BACKEND_URL}/api/file/assets?path=${post.img}`}
                      alt={post.name[language.code]}
                      className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center text-sm text-gray-500 mb-3">
                      <CalendarIcon className="w-4 h-4 ltr:mr-2 rtl:ml-2" />
                      {formatDate(post.createdAt)}
                      <ClockIcon className="w-4 h-4 ltr:ml-4 ltr:mr-2 rtl:mr-4 rtl:ml-2" />
                      5 {language.code === "ar" ? "دقائق" : "min read"}
                    </div>
                    <h3 className="text-lg font-bold text-navy-900 mb-3 line-clamp-2">
                      {post.name[language.code]}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {post.description[language.code]}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-500">
                        <UserIcon className="w-4 h-4 rtl:mr-0 rtl:ml-2" />
                        <span className="truncate">
                          {language.code === "ar" ? "ريادة" : "Riyada"}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default BlogPage;
