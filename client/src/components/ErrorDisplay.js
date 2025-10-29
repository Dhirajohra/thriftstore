import React from 'react';

const ErrorDisplay = ({ message, onRetry }) => {
  return (
    <div style={{ 
      color: 'red', 
      padding: '20px', 
      border: '1px solid red', 
      borderRadius: '5px',
      textAlign: 'center'
    }}>
      <strong>Error:</strong> {message}
      <br />
      <button 
        onClick={onRetry}
        style={{
          marginTop: '10px',
          padding: '8px 16px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Try Again
      </button>
    </div>
  );
};

export default ErrorDisplay;
