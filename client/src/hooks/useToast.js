import { useCallback } from 'react';

export const useToast = () => {
  const showToast = useCallback((message, type = 'success') => {
    // Create toast element
    const toast = document.createElement('div');
    toast.textContent = message;
    
    const styles = {
      success: {
        background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
        boxShadow: '0 4px 15px rgba(72, 187, 120, 0.4)'
      },
      error: {
        background: 'linear-gradient(135deg, #f56565 0%, #e53e3e 100%)',
        boxShadow: '0 4px 15px rgba(245, 101, 101, 0.4)'
      },
      warning: {
        background: 'linear-gradient(135deg, #ed8936 0%, #dd6b20 100%)',
        boxShadow: '0 4px 15px rgba(237, 137, 54, 0.4)'
      },
      info: {
        background: 'linear-gradient(135deg, #4299e1 0%, #3182ce 100%)',
        boxShadow: '0 4px 15px rgba(66, 153, 225, 0.4)'
      }
    };

    toast.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      color: white;
      padding: 12px 20px;
      border-radius: 8px;
      z-index: 10000;
      font-weight: 600;
      animation: slideIn 0.3s ease;
      ${Object.entries(styles[type]).map(([prop, value]) => `${prop}: ${value};`).join(' ')}
    `;
    
    document.body.appendChild(toast);
    
    // Remove after 3 seconds
    setTimeout(() => {
      toast.style.animation = 'slideOut 0.3s ease';
      setTimeout(() => {
        if (document.body.contains(toast)) {
          document.body.removeChild(toast);
        }
      }, 300);
    }, 3000);
  }, []);

  return showToast;
};
