import { useFonts as expoUseFonts } from 'expo-font';
import { useEffect, useState } from 'react';

export const useFonts = () => {
  const [loaded, error] = expoUseFonts({
    // Only load fonts when actually needed
  });

  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return {
    fontsLoaded: loaded || isReady,
    fontError: error
  };
};