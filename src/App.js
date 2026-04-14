import React, { useState, useEffect } from 'react';
import ArticleForm from './components/ArticleForm';
import ArticleList from './components/ArticleList';
import SummaryBox from './components/SummaryBox';
import { getArticles } from './api';

function App() {
  const [articles, setArticles] = useState([]);
  const [currentSummary, setCurrentSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch articles on component mount
  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      const response = await getArticles();
      setArticles(response.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching articles:', err);
      setError('Failed to load articles. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  const handleArticleCreated = (newArticle) => {
    // Add new article to the list
    setArticles([...articles, newArticle]);
  };

  const handleSummaryGenerated = (summaryData) => {
    // Display summary in modal
    setCurrentSummary(summaryData);
  };

  const closeSummary = () => {
    setCurrentSummary(null);
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>📰 AI News Summarizer</h1>
        <p>Create articles and generate AI-powered summaries</p>
      </header>

      <main style={styles.main}>
        {error && <div style={styles.errorBanner}>{error}</div>}

        {loading ? (
          <div style={styles.loading}>Loading articles...</div>
        ) : (
          <>
            <ArticleForm onArticleCreated={handleArticleCreated} />
            <ArticleList
              articles={articles}
              onSummaryGenerated={handleSummaryGenerated}
            />
          </>
        )}

        <SummaryBox summary={currentSummary} onClose={closeSummary} />
      </main>

      <footer style={styles.footer}>
        <p>Backend: http://127.0.0.1:8000</p>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    backgroundColor: '#2c3e50',
    color: 'white',
    padding: '30px 20px',
    textAlign: 'center',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  main: {
    flex: 1,
    maxWidth: '1000px',
    margin: '0 auto',
    width: '100%',
    padding: '20px',
  },
  footer: {
    backgroundColor: '#2c3e50',
    color: 'white',
    textAlign: 'center',
    padding: '20px',
    fontSize: '14px',
  },
  errorBanner: {
    backgroundColor: '#f8d7da',
    color: '#721c24',
    padding: '15px',
    borderRadius: '4px',
    marginBottom: '20px',
    border: '1px solid #f5c6cb',
  },
  loading: {
    textAlign: 'center',
    padding: '40px 20px',
    color: '#666',
    fontSize: '18px',
  },
};

export default App;
