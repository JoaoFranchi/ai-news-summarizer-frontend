import React from 'react';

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
        
        <div style={styles.summarySection}>
          <h3>Summary:</h3>
          <p style={styles.text}>{summary.summary}</p>
        </div>

        {summary.key_points && summary.key_points.length > 0 && (
          <div style={styles.keyPointsSection}>
            <h3>Key Points:</h3>
            <ul style={styles.list}>
              {summary.key_points.map((point, idx) => (
                <li key={idx} style={styles.listItem}>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        )}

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
  keyPointsSection: {
    marginBottom: '20px',
  },
  text: {
    lineHeight: '1.6',
    color: '#333',
  },
  list: {
    paddingLeft: '20px',
  },
  listItem: {
    marginBottom: '8px',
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
