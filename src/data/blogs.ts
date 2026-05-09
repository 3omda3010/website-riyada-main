import api from "../api";
import { BlogPost, BlogPostItem } from "../types";

export const fetchBlogPosts = async (): Promise<BlogPost[]> => {
    try {
        const { data } = await api.get<BlogPost[]>('/api/bloger');
        return data;
    } catch (error) {
        console.error('Error fetching blog posts:', error);
        return [];
    }
};

export const getBlogPost = async (id: string): Promise<BlogPostItem | undefined> => {
    try {
        const { data } = await api.get<BlogPostItem>(`/api/bloger/${id}`);
        return data;
    } catch (error) {
        console.error('Error fetching blog post:', error);
    }
};