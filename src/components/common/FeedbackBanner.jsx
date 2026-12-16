import React from 'react';

export function FeedbackBanner({ feedback, onDismiss }) {
  if (!feedback || !feedback.message) return null;

  const styles = {
    error: {
      background: '#450a0a',
      border: '1px solid #ef4444',
      color: '#fecaca',
    },
    success: {
      background: '#052e16',
      border: '1px solid #22c55e',
      color: '#bbf7d0',
    },
    info: {
      background: '#172554',
      border: '1px solid #3b82f6',
      color: '#bfdbfe',
    },
  };

  const activeStyle = styles[feedback.type] || styles.info;

  return (
    <div
      role="alert"
      style={{
        ...activeStyle,
        padding: '10px 14px',
        borderRadius: '8px',
        marginBottom: '12px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '12px',
        fontSize: '0.9rem',
      }}
    >
      <span>{feedback.message}</span>
      {onDismiss && (
        <button
          onClick={onDismiss}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'inherit',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '1rem',
          }}
          aria-label="Dismiss message"
        >
          ×
        </button>
      )}
    </div>
  );
}