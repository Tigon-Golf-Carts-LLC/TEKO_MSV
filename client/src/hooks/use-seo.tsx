import { useEffect } from 'react';
import { updateSEO, SEOData } from '@/utils/seo';

export const useSEO = (seoData: SEOData) => {
  useEffect(() => {
    updateSEO(seoData);
    
    // Cleanup function to restore original title when component unmounts
    return () => {
      document.title = "TEKO Medium Speed Vehicles - Coming Soon | Professional MSV Solutions";
    };
  }, [seoData]);
};
