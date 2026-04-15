import React from 'react';

const FullArticleModal = ({ article, loading, error, onRetry, onClose }) => {
  if (!article && !loading && !error) {
    return null;
  }

  const title = article?.title || 'Loading article...';

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(event) => event.stopPropagation()}>
        <div style={styles.headerRow}>
          <h2 style={styles.title}>{title}</h2>
          <button style={styles.closeButton} onClick={onClose}>
            Close
          </button>
        </div>
        <div style={styles.contentBox}>
          {loading && <p style={styles.helperText}>Loading full article content...</p>}

          {!loading && error && (
            <div>
              <p style={styles.errorText}>{error}</p>
              <button style={styles.retryButton} onClick={onRetry}>Try again</button>
            </div>
          )}

          {!loading && !error && article?.content && (
            <p style={styles.contentText}>{article.content}</p>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(19, 51, 95, 0.55)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px',
    zIndex: 999,
  },
  modal: {
    width: 'min(900px, 100%)',
    maxHeight: '90vh',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 20px 40px rgba(17, 25, 40, 0.25)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  headerRow: {
    padding: '16px 18px',
    borderBottom: '1px solid #e5e7eb',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
  },
  title: {
    margin: 0,
    color: '#0f172a',
    fontSize: '20px',
    lineHeight: 1.3,
  },
  closeButton: {
    backgroundColor: '#13335f',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    padding: '8px 12px',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
  contentBox: {
    padding: '18px',
    overflowY: 'auto',
  },
  contentText: {
    margin: 0,
    color: '#1f2937',
    lineHeight: 1.7,
    whiteSpace: 'pre-wrap',
  },
  helperText: {
    margin: 0,
    color: '#4b5563',
  },
  errorText: {
    margin: '0 0 10px 0',
    color: '#8a2230',
  },
  retryButton: {
    backgroundColor: '#13335f',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    padding: '8px 12px',
    cursor: 'pointer',
  },
};

export default FullArticleModal;
