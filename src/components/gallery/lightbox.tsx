import { CSSProperties, useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const ANIMATION_MS = 400;
/** How far (px) the page has to scroll before the lightbox closes. */
const SCROLL_CLOSE_THRESHOLD = 60;

interface LightboxProps {
    /** The gallery image being enlarged; the lightbox grows out of it and shrinks back into it. */
    source: HTMLImageElement;
    onClosed: () => void;
}

const rectStyle = (rect: DOMRect): CSSProperties => ({
    top: rect.top,
    left: rect.left,
    width: rect.width,
    height: rect.height,
});

/** Fits the photo in the space below the header, which stays on top of the lightbox. */
const fullscreenStyle = (image: HTMLImageElement): CSSProperties => {
    const headerHeight = (document.querySelector('.navbar') as HTMLElement | null)?.offsetHeight ?? 0;
    const availableHeight = window.innerHeight - headerHeight;
    const maxWidth = window.innerWidth * 0.92;
    const maxHeight = availableHeight * 0.9;
    const ratio = image.naturalWidth / image.naturalHeight || 1.5;
    const width = Math.min(maxWidth, maxHeight * ratio);
    const height = width / ratio;
    return {
        top: headerHeight + (availableHeight - height) / 2,
        left: (window.innerWidth - width) / 2,
        width,
        height,
    };
};

/**
 * Animates a gallery image from its tile to nearly full screen. Clicking outside the
 * image, scrolling, or pressing Escape reverses the animation back into the tile.
 */
const Lightbox = ({ source, onClosed }: LightboxProps) => {
    const [style, setStyle] = useState<CSSProperties>(() => rectStyle(source.getBoundingClientRect()));
    const [open, setOpen] = useState(false);
    const closing = useRef(false);
    const imageRef = useRef<HTMLImageElement>(null);
    const closeFrame = useRef<number | null>(null);

    /**
     * Shrinks back into the tile frame by frame, re-measuring the tile every frame. The page
     * is often still scrolling while this runs (scrolling is one way to close), so aiming at
     * where the tile was when closing started would land in the wrong place.
     */
    const close = useCallback(() => {
        const image = imageRef.current;
        if (closing.current || !image) return;
        closing.current = true;
        setOpen(false);

        const from = image.getBoundingClientRect();
        // Position is driven below; only the corner rounding keeps its CSS transition.
        image.style.transition = 'border-radius var(--lightbox-duration) ease';
        const start = performance.now();

        const step = (now: number) => {
            const t = Math.min(1, (now - start) / ANIMATION_MS);
            const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
            const to = source.getBoundingClientRect();
            const mix = (a: number, b: number) => `${a + (b - a) * eased}px`;
            image.style.top = mix(from.top, to.top);
            image.style.left = mix(from.left, to.left);
            image.style.width = mix(from.width, to.width);
            image.style.height = mix(from.height, to.height);
            if (t < 1) {
                closeFrame.current = requestAnimationFrame(step);
            } else {
                closeFrame.current = null;
                onClosed();
            }
        };
        closeFrame.current = requestAnimationFrame(step);
    }, [source, onClosed]);

    useEffect(() => () => {
        if (closeFrame.current !== null) cancelAnimationFrame(closeFrame.current);
    }, []);

    // Grow from the tile once the starting position has been painted.
    useEffect(() => {
        let frame = requestAnimationFrame(() => {
            frame = requestAnimationFrame(() => {
                setStyle(fullscreenStyle(source));
                setOpen(true);
            });
        });
        return () => cancelAnimationFrame(frame);
    }, [source]);

    useEffect(() => {
        const startY = window.scrollY;
        let wheelDistance = 0;
        let touchStartY: number | null = null;

        const onScroll = () => {
            if (!closing.current && Math.abs(window.scrollY - startY) > SCROLL_CLOSE_THRESHOLD) close();
        };
        // Wheel and touch cover the top and bottom of the page, where the page can't scroll further.
        const onWheel = (event: WheelEvent) => {
            wheelDistance += Math.abs(event.deltaY);
            if (wheelDistance > SCROLL_CLOSE_THRESHOLD) close();
        };
        const onTouchStart = (event: TouchEvent) => { touchStartY = event.touches[0].clientY; };
        const onTouchMove = (event: TouchEvent) => {
            if (touchStartY !== null && Math.abs(event.touches[0].clientY - touchStartY) > SCROLL_CLOSE_THRESHOLD) close();
        };
        const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') close(); };
        const onResize = () => { if (!closing.current) setStyle(fullscreenStyle(source)); };

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('wheel', onWheel, { passive: true });
        window.addEventListener('touchstart', onTouchStart, { passive: true });
        window.addEventListener('touchmove', onTouchMove, { passive: true });
        window.addEventListener('keydown', onKey);
        window.addEventListener('resize', onResize);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('wheel', onWheel);
            window.removeEventListener('touchstart', onTouchStart);
            window.removeEventListener('touchmove', onTouchMove);
            window.removeEventListener('keydown', onKey);
            window.removeEventListener('resize', onResize);
        };
    }, [source, close]);

    return createPortal(
        <div
            className={`lightbox ${open ? 'open' : ''}`}
            style={{ '--lightbox-duration': `${ANIMATION_MS}ms` } as CSSProperties}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={source.alt || 'Photo'}
        >
            <img
                ref={imageRef}
                className="lightbox-image"
                src={source.currentSrc || source.src}
                alt={source.alt}
                style={style}
                onClick={event => event.stopPropagation()}
            />
        </div>,
        document.body,
    );
};

export default Lightbox;
