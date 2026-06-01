import React from 'react';

export const ToastContext = React.createContext();

export function useToast() {
  return React.use(ToastContext);
}

function ToastProvider({ children }) {
  const [toasts, setToasts] = React.useState([]);

  useEscapeKey(() => {
    setToasts([]);
  });

  function createToast(variant, message) {
    const newToast = { id: crypto.randomUUID(), variant, message };

    setToasts([...toasts, newToast]);
  }

  function closeToast(id) {
    setToasts(toasts.filter((toast) => toast.id !== id));
  }

  return (
    <ToastContext value={{ toasts, createToast, closeToast }}>
      {children}
    </ToastContext>
  );
}

function useEscapeKey(callback) {
  React.useEffect(() => {
    function handleEscapeKey(event) {
      if (event.key === 'Escape') {
        event.preventDefault();

        callback();
      }
    }

    window.addEventListener('keydown', handleEscapeKey);

    return () => window.removeEventListener('keydown', handleEscapeKey);
  }, [callback]);
}

export default ToastProvider;
