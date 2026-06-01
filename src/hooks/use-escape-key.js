import React from 'react';

export function useEscapeKey(callback) {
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
