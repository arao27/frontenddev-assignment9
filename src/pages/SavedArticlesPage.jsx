import ArticleCard from '../components/ArticleCard';
import { useArticles } from '../context/ArticlesContext';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

function SavedArticlesPage() {
  const { user } = useAuth();
  const { getUserSavedArticles } = useArticles();

  // Redirect if not logged in
  if (!user) return <Navigate to="/login" replace />;

  const userArticles = getUserSavedArticles();

  return (
    <div>
      <h2 className="page-heading">Saved Articles</h2>

      {userArticles.length === 0 ? (
        <div className="message">
          No saved articles yet. Browse articles and click the bookmark icon to save them!
        </div>
      ) : (
        <div className="articles-grid">
          {userArticles.map((article, index) => (
            <ArticleCard key={index} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}

export default SavedArticlesPage;