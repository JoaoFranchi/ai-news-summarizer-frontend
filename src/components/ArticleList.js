import React, { useState } from 'react';
import { summarizeText } from '../api';

const normalizeApiError = (err, fallback) => {
  const detail = err?.response?.data?.detail;

  if (typeof detail === 'string') {
    return detail;
  }

  if (Array.isArray(detail)) {
    const messages = detail
      .map((item) => {
        if (typeof item === 'string') {
          return item;
        }
        if (item && typeof item.msg === 'string') {
          return item.msg;
        }
        return null;
      })
      .filter(Boolean);

    if (messages.length > 0) {
      return messages.join(', ');
    }
  }

  return fallback;
};

const ArticleList = ({
  articles,
  onSummaryGenerated,
  summaryLength,
  onSummaryLengthChange,
  onViewFullArticle,
  emptyMessage = 'No articles yet. Create one above!',
}) => {
  const [loadingId, setLoadingId] = useState(null);
  const [error, setError] = useState(null);

  const handleSummarize = async (article) => {
    setLoadingId(article.id);
    setError(null);

    try {
      const response = await summarizeText({
        article_text: article.content,
        article_id: article.id,
        length: summaryLength,
      });

      // Notify parent component
      if (onSummaryGenerated) {
        onSummaryGenerated(response.data);
      }
    } catch (err) {
      console.error('Error summarizing article:', err);
      setError(normalizeApiError(err, 'Failed to summarize article. Please try again.'));
    } finally {
      setLoadingId(null);
    }
  };

  if (!articles || articles.length === 0) {
    return (
      <div style={styles.emptyState}>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.headerRow}>
        <h2>Articles ({articles.length})</h2>
        <div style={styles.lengthControl}>
          <label htmlFor="summary-length" style={styles.lengthLabel}>Summary length</label>
          <select
            id="summary-length"
            value={summaryLength}
            onChange={(event) => onSummaryLengthChange(event.target.value)}
            style={styles.lengthSelect}
          >
            <option value="short">Short</option>
            <option value="medium">Medium</option>
            <option value="long">Long</option>
          </select>
        </div>
      </div>
      {error && <div style={styles.errorBanner}>{error}</div>}
      <div style={styles.articlesList}>
        {articles.map((article) => (
          <div key={article.id} style={styles.articleCard}>
            <h3>{article.title}</h3>
            <span style={styles.categoryBadge}>{article.category || 'General'}</span>
            <p style={styles.content}>
              {article.content.length > 200
                ? `${article.content.substring(0, 200)}...`
                : article.content}
            </p>
            <div style={styles.actionsRow}>
              <button
                onClick={() => handleSummarize(article)}
                style={styles.button}
                disabled={loadingId === article.id}
              >
                {loadingId === article.id ? 'Summarizing...' : 'Summarize'}
              </button>
              <button
                onClick={() => onViewFullArticle(article)}
                style={styles.secondaryButton}
              >
                View Full Article
              </button>
            </div>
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
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '12px',
    flexWrap: 'wrap',
  },
  lengthControl: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  lengthLabel: {
    color: '#1f2937',
    fontSize: '14px',
    fontWeight: 600,
  },
  lengthSelect: {
    padding: '8px 10px',
    border: '1px solid #c3c9d4',
    borderRadius: '6px',
    backgroundColor: '#fff',
    minWidth: '120px',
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
  actionsRow: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
  },
  categoryBadge: {
    display: 'inline-block',
    backgroundColor: '#eef5ff',
    color: '#1f4f9a',
    borderRadius: '999px',
    padding: '4px 10px',
    fontSize: '12px',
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
  secondaryButton: {
    backgroundColor: '#1f4f9a',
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
  errorBanner: {
    backgroundColor: '#fde8ea',
    color: '#8a2230',
    padding: '10px',
    borderRadius: '4px',
    marginBottom: '12px',
    border: '1px solid #efc4ca',
  },
};

export default ArticleList;
