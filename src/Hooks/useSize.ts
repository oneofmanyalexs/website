import { useEffect, useState } from 'react';
import { WindowSize } from '../types/styling';

const useSize = () => {
  const [windowSize, setWindowSize] = useState<WindowSize>({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    setWindowSize({
      width: document.body.clientWidth,
      height: window.innerHeight,
    });

    const windowSizeHandler = () => {
      setWindowSize({
        width: document.body.clientWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener('resize', windowSizeHandler);

    return () => {
      window.removeEventListener('resize', windowSizeHandler);
    };
  }, [windowSize.width]);

  return windowSize;
};

export default useSize;
