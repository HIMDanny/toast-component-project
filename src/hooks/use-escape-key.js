import React from 'react';

export function useEscapeKey(callback) {
  const callbackRef = React.useRef(callback);

  React.useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  React.useEffect(() => {
    function handleEscapeKey(event) {
      if (event.key === 'Escape') {
        event.preventDefault();

        callbackRef.current();
      }
    }

    window.addEventListener('keydown', handleEscapeKey);

    return () => window.removeEventListener('keydown', handleEscapeKey);
  }, []);
}
