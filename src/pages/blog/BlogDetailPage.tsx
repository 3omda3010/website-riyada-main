import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import { getBlogPost } from '../../data/blogs';
import {
  CalendarIcon,
  ClockIcon,
  UserIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ShareIcon
} from '@heroicons/react/24/outline';
import ReactMarkdown from 'react-markdown';
import { BlogPostItem } from '../../types';

const BlogDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isRTL = language.code === 'ar';
  const [post, setPost] = useState<BlogPostItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPost = async () => {
      if (!id) {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const fetchedPost = await getBlogPost(id);
        setPost(fetchedPost || null);
      } catch (error) {
        console.error('Error loading post:', error);
        setPost(null);
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-navy-50 to-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-500 mx-auto mb-4"></div>
          <p className="text-gray-600">
            {language.code === 'ar' ? 'جاري تحميل المقال...' : 'Loading article...'}
          </p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-navy-50 to-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-navy-900 mb-4">
            {language.code === 'ar' ? 'المقال غير موجود' : 'Article Not Found'}
          </h1>
          <p className="text-gray-600 mb-8">
            {language.code === 'ar'
              ? 'لم يتم العثور على المقال المطلوب'
              : 'The requested article could not be found'}
          </p>
          <button
            onClick={() => navigate('/blog')}
            className="bg-gold-500 text-white px-6 py-3 rounded-lg hover:bg-gold-600 transition-colors"
          >
            {language.code === 'ar' ? 'العودة للمدونة' : 'Back to Blog'}
          </button>
        </div>
      </div>
    );
  }

  const blog = post.obj;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return language.code === 'ar'
      ? date.toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })
      : date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: blog.name[language.code],
          text: blog.description[language.code],
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-gradient-to-b from-navy-50 to-white min-h-screen"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
        <img
          src={`${import.meta.env.VITE_BACKEND_URL}/api/file/assets?path=${blog.img}`}
          alt={blog.name[language.code]}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="max-w-4xl mx-auto px-4 text-center text-white">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-5xl font-bold mb-4"
            >
              {blog.name[language.code]}
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center justify-center space-x-6 text-white/90"
            >
              <div className="flex items-center">
                <UserIcon className="w-5 h-5 ltr:mr-2 rtl:ml-2" />
                {language.code === 'ar' ? 'ريادة' : 'Riyada'}
              </div>
              <div className="flex items-center">
                <CalendarIcon className="w-5 h-5 mx-2" />
                {formatDate(blog.createdAt)}
              </div>
              <div className="flex items-center">
                <ClockIcon className="w-5 h-5 mr-2 rtl:ml-2" />
                5 {language.code === 'ar' ? 'دقائق' : 'min read'}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Content */}
        <div className="lg:col-span-3">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            {/* Back Button */}
            <button
              onClick={() => navigate('/blog')}
              className="flex items-center text-gold-600 hover:text-gold-700 mb-8 transition-colors"
            >
              {isRTL ? (
                <>
                  <ArrowRightIcon className="w-5 h-5 ml-2" />
                  العودة للمدونة
                </>
              ) : (
                <>
                  <ArrowLeftIcon className="w-5 h-5 mr-2" />
                  Back to Blog
                </>
              )}
            </button>

            {/* Article Meta */}
            {/* You can add tags or categories here if you extend the BlogPost interface */}
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                {/* Example: <span className="px-3 py-1 bg-gold-100 text-gold-800 text-sm font-medium rounded-full">{blog.category}</span> */}
              </div>
              <button
                onClick={handleShare}
                className="flex items-center text-gray-500 hover:text-gold-600 transition-colors"
              >
                <ShareIcon className="w-5 h-5 mr-2 rtl:ml-2" />
                {language.code === 'ar' ? 'مشاركة' : 'Share'}
              </button>
            </div>

            {/* Article Content */}
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
              <ReactMarkdown
                components={{
                  h1: ({ children }) => (
                    <h1 className="text-3xl font-bold text-navy-900 mb-6 mt-8">{children}</h1>
                  ),
                  h2: ({ children }) => (
                    <h2 className="text-2xl font-bold text-navy-900 mb-4 mt-8">{children}</h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="text-xl font-bold text-navy-900 mb-3 mt-6">{children}</h3>
                  ),
                  p: ({ children }) => (
                    <p className="text-gray-700 mb-4 leading-relaxed">{children}</p>
                  ),
                  ul: ({ children }) => (
                    <ul className="list-disc list-inside mb-4 text-gray-700">{children}</ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="list-decimal list-inside mb-4 text-gray-700">{children}</ol>
                  ),
                  li: ({ children }) => (
                    <li className="mb-2">{children}</li>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="border-l-4 border-gold-500 pl-4 italic text-gray-600 my-6">
                      {children}
                    </blockquote>
                  ),
                }}
              >
                {post.file}
              </ReactMarkdown>
            </div>
          </motion.article>
        </div>
      </div>
    </motion.div>
  );
};

export default BlogDetailPage;
