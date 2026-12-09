import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const getDistance = (first, second) =>
  Math.hypot(first.x - second.x, first.y - second.y);

const ImageViewer = ({ images, initialIndex, onClose }) => {
  const [imageIndex, setImageIndex] = useState(initialIndex);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const scaleRef = useRef(1);
  const offsetRef = useRef({ x: 0, y: 0 });
  const pointers = useRef(new Map());
  const gesture = useRef(null);

  const updateScale = useCallback((value) => {
    const nextScale = Math.max(1, Math.min(5, value));
    scaleRef.current = nextScale;
    setScale(nextScale);
  }, []);

  const updateOffset = useCallback((value) => {
    offsetRef.current = value;
    setOffset(value);
  }, []);

  const changeImage = useCallback((direction) => {
    setImageIndex((current) => (current + direction + images.length) % images.length);
    updateScale(1);
    updateOffset({ x: 0, y: 0 });
    pointers.current.clear();
    gesture.current = null;
  }, [images.length, updateOffset, updateScale]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') changeImage(-1);
      if (event.key === 'ArrowRight') changeImage(1);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [changeImage, onClose]);

  const handlePointerDown = (event) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointers.current.size >= 2) {
      const [first, second] = Array.from(pointers.current.values());
      gesture.current = {
        type: 'pinch',
        distance: getDistance(first, second),
        scale: scaleRef.current,
      };
    } else {
      gesture.current = {
        type: 'pan',
        x: event.clientX,
        y: event.clientY,
        offset: offsetRef.current,
      };
    }
  };

  const handlePointerMove = (event) => {
    if (!pointers.current.has(event.pointerId)) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointers.current.size >= 2 && gesture.current?.type === 'pinch') {
      const [first, second] = Array.from(pointers.current.values());
      const distance = getDistance(first, second);
      if (gesture.current.distance > 0) {
        updateScale(gesture.current.scale * (distance / gesture.current.distance));
      }
    } else if (pointers.current.size === 1 && scaleRef.current > 1) {
      const start = gesture.current;
      if (start?.type === 'pan') {
        updateOffset({
          x: start.offset.x + event.clientX - start.x,
          y: start.offset.y + event.clientY - start.y,
        });
      }
    }
  };

  const handlePointerUp = (event) => {
    pointers.current.delete(event.pointerId);

    if (pointers.current.size === 1) {
      const [point] = Array.from(pointers.current.values());
      gesture.current = {
        type: 'pan',
        x: point.x,
        y: point.y,
        offset: offsetRef.current,
      };
    } else {
      gesture.current = null;
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Project image viewer"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}>
      <button
        type="button"
        aria-label="Close image viewer"
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-3xl text-white hover:bg-white/20"
        onClick={onClose}>
        ×
      </button>

      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 px-4 py-3 text-3xl text-white hover:bg-white/20 sm:left-6"
            onClick={() => changeImage(-1)}>
            &lt;
          </button>
          <button
            type="button"
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 px-4 py-3 text-3xl text-white hover:bg-white/20 sm:right-6"
            onClick={() => changeImage(1)}>
            &gt;
          </button>
        </>
      )}

      <div
        className="flex h-full w-full touch-none items-center justify-center overflow-hidden p-12 sm:p-16"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}>
        <img
          src={images[imageIndex]}
          alt={`Project screenshot ${imageIndex + 1} of ${images.length}`}
          draggable="false"
          className="max-h-full max-w-full select-none object-contain"
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
            touchAction: 'none',
          }}
        />
      </div>

      <div className="absolute bottom-4 text-sm text-white/80">
        {imageIndex + 1} / {images.length}
      </div>
    </div>,
    document.body,
  );
};

export default ImageViewer;
