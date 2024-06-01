import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const useCanonicalLink = (baseURL) => {
  const location = useLocation();

  useEffect(() => {
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.href = `${baseURL}${location.pathname}`;
    } else {
      const link = document.createElement('link');
      link.rel = 'canonical';
      link.href = `${baseURL}${location.pathname}`;
      document.head.appendChild(link);
    }
  }, [baseURL, location]);
};

export default useCanonicalLink;
