import React, { useState } from 'react';
import { summarizeText } from '../api';

const ArticleList = ({ articles, onSummaryGenerated }) => {
  const [loadingId, setLoadingId] = useState(null);

  const handleSummarize = async (article) => {
    setLoadingId(article.id);

    try {
      const response = await summarizeText({
        text: article.content,
        article_id: article.id,
      });

      // Notify parent component
      if (onSummaryGenerated) {
        onSummaryGenerated(response.data);
      }
    } catch (err) {
      console.error('Error summarizing article:', err);
      alert('Failed to summarize article. Please try again.');
    } finally {
      setLoadingId(null);
    }
  };

  if (!articles || articles.length === 0) {
    return (
      <div style={styles.emptyState}>
        <p>No articles yet. Create one above!</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2>Articles ({articles.length})</h2>
      <div style={styles.articlesList}>
        {articles.map((article) => (
          <div key={article.id} style={styles.articleCard}>
            <h3>{article.title}</h3>
            <p style={styles.content}>{article.content.substring(0, 200)}...</p>
            <button
              onClick={() => handleSummarize(article)}
              style={styles.button}
              disabled={loadingId === article.id}
            >
              {loadingId === article.id ? 'Summarizing...' : 'Summarize'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    marginBottom: '20px',
  },
  articlesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  articleCard: {
    border: '1px solid #ddd',
    padding: '15px',
    borderRadius: '8px',
    backgroundColor: '#fff',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  content: {
    color: '#666',
    marginBottom: '10px',
  },
  button: {
    backgroundColor: '#28a745',
    color: 'white',
    padding: '8px 15px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  emptyState: {
    padding: '20px',
    textAlign: 'center',
    color: '#999',
  },
};

export default ArticleList;
