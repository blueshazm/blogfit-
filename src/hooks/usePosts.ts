import { useState, useEffect } from 'react';
import postsData from '@/data/posts.json';

export interface Post {
  id: number;
  image: string;
  category: string;
  categoryColor: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  author: string;
}

export const usePosts = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simula carregamento dos posts
    const loadPosts = async () => {
      try {
        // Carrega posts do localStorage se existirem, senão usa os dados padrão
        const savedPosts = localStorage.getItem('blog-posts');
        if (savedPosts) {
          setPosts(JSON.parse(savedPosts));
        } else {
          setPosts(postsData);
          localStorage.setItem('blog-posts', JSON.stringify(postsData));
        }
      } catch (error) {
        console.error('Erro ao carregar posts:', error);
        setPosts(postsData);
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, []);

  const addPost = (newPost: Omit<Post, 'id'>) => {
    const post: Post = {
      ...newPost,
      id: Date.now(), // Gera ID único baseado no timestamp
    };
    
    const updatedPosts = [post, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem('blog-posts', JSON.stringify(updatedPosts));
    return post;
  };

  const updatePost = (id: number, updatedPost: Partial<Post>) => {
    const updatedPosts = posts.map(post => 
      post.id === id ? { ...post, ...updatedPost } : post
    );
    setPosts(updatedPosts);
    localStorage.setItem('blog-posts', JSON.stringify(updatedPosts));
  };

  const deletePost = (id: number) => {
    const updatedPosts = posts.filter(post => post.id !== id);
    setPosts(updatedPosts);
    localStorage.setItem('blog-posts', JSON.stringify(updatedPosts));
  };

  const getPostById = (id: number) => {
    return posts.find(post => post.id === id);
  };

  return {
    posts,
    loading,
    addPost,
    updatePost,
    deletePost,
    getPostById
  };
};