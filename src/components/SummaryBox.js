import React from 'react';

const formatLengthLabel = (length) => {
  if (!length || typeof length !== 'string') {
    return 'Medium';
  }
  return `${length.charAt(0).toUpperCase()}${length.slice(1).toLowerCase()}`;
};

const SummaryBox = ({ summary, onClose }) => {
  if (!summary) {
    return null;
  }

  return (
    <div style={styles.overlay}>
      <div style={styles.container}>
        <button style={styles.closeButton} onClick={onClose}>
          ×
        </button>
        <h2>Summary Generated</h2>
        <div style={styles.metaRow}>
          <span style={styles.lengthBadge}>Length: {formatLengthLabel(summary.length)}</span>
        </div>
        
        <div style={styles.summarySection}>
          <h3>Summary:</h3>
          <p style={styles.text}>{summary.summary}</p>
        </div>

        <button style={styles.okButton} onClick={onClose}>
          OK
        </button>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  container: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '8px',
    maxWidth: '600px',
    width: '90%',
    maxHeight: '80vh',
    overflowY: 'auto',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    position: 'relative',
  },
  closeButton: {
    position: 'absolute',
    top: '10px',
    right: '10px',
    backgroundColor: 'transparent',
    border: 'none',
    fontSize: '28px',
    cursor: 'pointer',
    color: '#999',
  },
  summarySection: {
    marginBottom: '20px',
  },
  metaRow: {
    marginBottom: '12px',
  },
  lengthBadge: {
    display: 'inline-block',
    backgroundColor: '#eef5ff',
    color: '#1f4f9a',
    border: '1px solid #bfd2f4',
    borderRadius: '999px',
    padding: '5px 10px',
    fontSize: '12px',
    fontWeight: 600,
    letterSpacing: '0.2px',
  },
  text: {
    lineHeight: '1.6',
    color: '#333',
  },
  okButton: {
    backgroundColor: '#007bff',
    color: 'white',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
    width: '100%',
  },
};

export default SummaryBox;
