import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const aboutImages = [
  '/images/clinic-1.jpg',
  '/images/clinic-2.jpg',
  '/images/clinic-3.jpg',
  '/images/clinic-4.jpg',
  '/images/clinic-5.jpg',
];

type ImageGalleryProps = {
  images: string[];
  alt: string;
  className?: string;
};

export default function ImageGallery({ images, alt, className = '' }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + images.length) % images.length);
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % images.length);
  };

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={images[activeIndex]}
        alt={`${alt}, image ${activeIndex + 1} of ${images.length}`}
        className="w-full h-full object-cover"
        loading="lazy"
        decoding="async"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent" />

      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
        <button
          type="button"
          onClick={showPrevious}
          aria-label="Show previous image"
          className="w-10 h-10 rounded-full bg-white/90 text-charcoal flex items-center justify-center shadow-lg hover:bg-white transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        <div className="flex items-center gap-1.5" aria-label={`Image ${activeIndex + 1} of ${images.length}`}>
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show image ${index + 1}`}
              className={`h-2 rounded-full transition-all ${index === activeIndex ? 'w-6 bg-white' : 'w-2 bg-white/60'}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={showNext}
          aria-label="Show next image"
          className="w-10 h-10 rounded-full bg-white/90 text-charcoal flex items-center justify-center shadow-lg hover:bg-white transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}