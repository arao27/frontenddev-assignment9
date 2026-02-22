import React, { createContext, useContext, useState } from 'react';

const ArticlesContext = createContext();

export function ArticlesProvider({ children }) {
  // user-scoped articles: { username1: [...], username2: [...] }
  const [savedArticlesByUser, setSavedArticlesByUser] = useState({});

  // Save an article for the current user
  const saveArticle = (username, article) => {
    setSavedArticlesByUser(prev => {
      const userArticles = prev[username] || [];
      // avoid duplicates
      if (userArticles.find(a => a.url === article.url)) return prev;
      return {
        ...prev,
        [username]: [...userArticles, article],
      };
    });
  };

  // Remove an article for a user
  const removeArticle = (username, url) => {
    setSavedArticlesByUser(prev => {
      const userArticles = prev[username] || [];
      return {
        ...prev,
        [username]: userArticles.filter(a => a.url !== url),
      };
    });
  };

  // Check if article is saved
  const isArticleSaved = (username, url) => {
    const userArticles = savedArticlesByUser[username] || [];
    return userArticles.some(a => a.url === url);
  };

  // Return current user's saved articles
  const getUserSavedArticles = (username) => {
    return savedArticlesByUser[username] || [];
  };

  // Return all users' saved articles for admin
  const getAllUserArticles = () => {
    return savedArticlesByUser;
  };

  return (
    <ArticlesContext.Provider
      value={{
        savedArticlesByUser,
        saveArticle,
        removeArticle,
        isArticleSaved,
        getUserSavedArticles,
        getAllUserArticles, // ✅ expose it for AdminPage
      }}
    >
      {children}
    </ArticlesContext.Provider>
  );
}

export const useArticles = () => {
  const context = useContext(ArticlesContext);
  if (!context) {
    throw new Error('useArticles must be used within ArticlesProvider');
  }
  return context;
};