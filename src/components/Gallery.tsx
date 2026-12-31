import { useCallback, useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

type Props = { images: string[]; title: string };

/** Swipeable image gallery: scroll/swipe, arrow buttons, dots and keyboard arrows. */
export function Gallery({ images, title }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const many = images.length > 1;

  const go = useCallback(
    (i: number) => {
      const el = track.current;
      if (!el) return;
      const next = Math.max(0, Math.min(images.length - 1, i));
      el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
    },
    [images.length]
  );

  // Keep the active index in sync with swiping/scrolling.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setIndex(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!many) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [go, index, many]);

  return (
    <div className="gallery" aria-roledescription="carousel" aria-label={`${title} images`}>
      <div className="gallery-track" ref={track}>
        {images.map((src, i) => (
          <figure key={`${src}-${i}`} className="gallery-slide" aria-label={`Image ${i + 1} of ${images.length}`}>
            <img className="gallery-backdrop" src={src} alt="" aria-hidden="true" />
            <img className="gallery-img" src={src} alt={`${title}, image ${i + 1}`} loading={i === 0 ? "eager" : "lazy"} />
          </figure>
        ))}
      </div>

      {many && (
        <>
          <button className="gallery-arrow prev" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous image">
            <FiChevronLeft />
          </button>
          <button
            className="gallery-arrow next"
            onClick={() => go(index + 1)}
            disabled={index === images.length - 1}
            aria-label="Next image"
          >
            <FiChevronRight />
          </button>
          <div className="gallery-footer">
            <div className="gallery-dots">
              {images.map((_, i) => (
                <button
                  key={i}
                  className={i === index ? "active" : ""}
                  onClick={() => go(i)}
                  aria-label={`Go to image ${i + 1}`}
                />
              ))}
            </div>
            <span className="gallery-count">{index + 1} / {images.length}</span>
          </div>
        </>
      )}
    </div>
  );
}
