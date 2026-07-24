import toast from 'react-hot-toast';

const toastConfig = {
  style: {
    background: '#111111',
    color: '#ffffff',
    fontFamily: '"Inter", sans-serif',
    borderRadius: '8px',
    fontSize: '14px',
    border: '1px solid rgba(212, 175, 55, 0.2)',
  },
  success: {
    iconTheme: {
      primary: '#D4AF37', // Gold
      secondary: '#111111',
    },
  },
};

export const showToast = {
  success: (message) => toast.success(message, toastConfig),
  error: (message) => toast.error(message, toastConfig),
  info: (message) => toast(message, toastConfig),
};
