import React, { useEffect, useState } from 'react';
import ArticleForm from './components/ArticleForm';
import ArticleList from './components/ArticleList';
import SummaryBox from './components/SummaryBox';
import FullArticleModal from './components/FullArticleModal';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import { getArticle, getArticles, getCurrentUser, setAuthToken } from './api';

function App() {
  const [authMode, setAuthMode] = useState('login');
  const [currentUser, setCurrentUser] = useState(null);

  const [articles, setArticles] = useState([]);
  const [currentSummary, setCurrentSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [summaryLength, setSummaryLength] = useState('medium');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [fullArticleLoading, setFullArticleLoading] = useState(false);
  const [fullArticleError, setFullArticleError] = useState(null);

  useEffect(() => {
    bootstrapSession();
  }, []);

  useEffect(() => {
    if (currentUser) {
      fetchArticles(categoryFilter);
    }
  }, [currentUser, categoryFilter]);

  const bootstrapSession = async () => {
    try {
      const response = await getCurrentUser();
      setCurrentUser(response.data);
    } catch (err) {
      setCurrentUser(null);
      setAuthToken(null);
    }
  };

  const fetchArticles = async (category = 'All') => {
    try {
      setLoading(true);
      const response = await getArticles(category);
      setArticles(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load articles.');
    } finally {
      setLoading(false);
    }
  };

  const handleArticleCreated = (newArticle) => {
    setArticles((prev) => [newArticle, ...prev]);
  };

  const handleSummaryGenerated = (summaryData) => {
    setCurrentSummary({
      ...summaryData,
      length: summaryLength,
    });
  };

  const closeSummary = () => {
    setCurrentSummary(null);
  };

  const handleViewFullArticle = async (article) => {
    setSelectedArticle(article);
    setFullArticleLoading(true);
    setFullArticleError(null);

    try {
      const response = await getArticle(article.id);
      setSelectedArticle(response.data);
    } catch (err) {
      setFullArticleError('Could not load the full article content.');
    } finally {
      setFullArticleLoading(false);
    }
  };

  const closeFullArticle = () => {
    setSelectedArticle(null);
    setFullArticleError(null);
    setFullArticleLoading(false);
  };

  const handleLogout = () => {
    setAuthToken(null);
    setCurrentUser(null);
    setArticles([]);
    setCurrentSummary(null);
    closeFullArticle();
    setError(null);
    setAuthMode('login');
  };

  const handleLoginSuccess = async () => {
    const response = await getCurrentUser();
    setCurrentUser(response.data);
    setAuthMode('login');
  };

  const normalizedSearchQuery = searchQuery.trim().toLowerCase();
  const filteredArticles = articles.filter((article) => {
    if (!normalizedSearchQuery) {
      return true;
    }

    const searchableText = [
      article.title,
      article.content,
      article.category,
      article.source_url,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedSearchQuery);
  });

  if (!currentUser) {
    return (
      <div style={styles.authPage}>
        <header style={styles.header}>
          <h1>AI News Summarizer</h1>
          <p>Register or login to browse and summarize articles</p>
        </header>

        {authMode === 'login' ? (
          <LoginForm onLoginSuccess={handleLoginSuccess} onSwitchToRegister={() => setAuthMode('register')} />
        ) : (
          <RegisterForm onRegisterSuccess={() => setAuthMode('login')} onSwitchToLogin={() => setAuthMode('login')} />
        )}
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <header style={styles.headerLoggedIn}>
        <div>
          <h1>AI News Summarizer</h1>
          <p>Welcome, {currentUser.name}</p>
        </div>
        <button style={styles.logoutButton} onClick={handleLogout}>
          Logout
        </button>
      </header>

      <main style={styles.main}>
        {error && <div style={styles.errorBanner}>{error}</div>}

        <div style={styles.topControls}>
          <select
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value)}
            style={styles.filterSelect}
          >
            {['All', 'General', 'Politics', 'Sports', 'Technology', 'Economy', 'Business', 'Science', 'Health', 'Entertainment'].map(
              (category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              )
            )}
          </select>
          <input
            type="text"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search by title, content, category..."
            style={styles.searchInput}
          />
        </div>

        {loading ? (
          <div style={styles.loading}>Loading articles...</div>
        ) : (
          <>
            <ArticleForm onArticleCreated={handleArticleCreated} />
            <ArticleList
              articles={filteredArticles}
              onSummaryGenerated={handleSummaryGenerated}
              summaryLength={summaryLength}
              onSummaryLengthChange={setSummaryLength}
              onViewFullArticle={handleViewFullArticle}
              emptyMessage={
                normalizedSearchQuery
                  ? 'No articles match your search.'
                  : 'No articles yet. Create one above!'
              }
            />
          </>
        )}

        <SummaryBox summary={currentSummary} onClose={closeSummary} />
        <FullArticleModal
          article={selectedArticle}
          loading={fullArticleLoading}
          error={fullArticleError}
          onRetry={() => selectedArticle && handleViewFullArticle(selectedArticle)}
          onClose={closeFullArticle}
        />
      </main>

      <footer style={styles.footer}>
        <p>Backend: http://127.0.0.1:8000</p>
      </footer>
    </div>
  );
}

const styles = {
  authPage: {
    minHeight: '100vh',
    backgroundColor: '#f5f6f8',
  },
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f6f8',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    backgroundColor: '#13335f',
    color: 'white',
    padding: '30px 20px',
    textAlign: 'center',
  },
  headerLoggedIn: {
    backgroundColor: '#13335f',
    color: 'white',
    padding: '18px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoutButton: {
    backgroundColor: '#ffcf40',
    border: 'none',
    borderRadius: '4px',
    padding: '8px 12px',
    cursor: 'pointer',
  },
  main: {
    flex: 1,
    maxWidth: '1000px',
    margin: '0 auto',
    width: '100%',
    padding: '20px',
  },
  topControls: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
    marginBottom: '16px',
    flexWrap: 'wrap',
  },
  filterSelect: {
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid #c3c9d4',
    minWidth: '190px',
  },
  searchInput: {
    flex: 1,
    minWidth: '240px',
    padding: '10px 12px',
    borderRadius: '6px',
    border: '1px solid #c3c9d4',
    backgroundColor: '#fff',
  },
  errorBanner: {
    backgroundColor: '#fde8ea',
    color: '#8a2230',
    padding: '10px',
    borderRadius: '4px',
    marginBottom: '16px',
    border: '1px solid #efc4ca',
  },
  loading: {
    textAlign: 'center',
    padding: '40px',
    color: '#666',
  },
  footer: {
    backgroundColor: '#13335f',
    color: 'white',
    textAlign: 'center',
    padding: '14px',
    fontSize: '14px',
  },
};

export default App;
