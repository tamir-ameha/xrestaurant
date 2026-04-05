'use client';
import { useEffect, useState } from 'react';

export function useImagePreloader(srcs: string[]) {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let count = 0;
    const imgs: HTMLImageElement[] = srcs.map((src) => {
      const img = new Image();
      img.src = src;
      img.onload = () => { 
        count++; 
        if (count === srcs.length) setLoaded(true); 
      };
      return img;
    });
    setImages(imgs);
  }, [srcs]);

  return { images, loaded };
}
