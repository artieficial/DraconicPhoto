import { CSSProperties, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const ANIMATION_MS = 400;
/** How far (px) the page has to scroll before the lightbox closes. */
const SCROLL_CLOSE_THRESHOLD = 60;

interface LightboxProps {
    /** The gallery image being enlarged; the lightbox grows out of it and shrinks back into it. */
    source: HTMLImageElement;
    onClosed: () => void;
}

interface Box { top: number; left: number; width: number; height: number }

/** Corner rounding on screen: rounded like the tile at the start, nearly square when open. */
const TILE_RADIUS = 12;
const OPEN_RADIUS = 4;

/** Fits the photo in the space below the header, which stays on top of the lightbox. */
const fullscreenBox = (image: HTMLImageElement): Box => {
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
 * Places the image, which is laid out at its full `open` size, over `box` on screen using
 * only a transform. Its pixels are drawn once at full size and merely scaled while it moves,
 * so nothing is redrawn (and nothing visibly sharpens) when an animation ends.
 */
const placeOver = (image: HTMLImageElement, open: Box, box: Box, radius: number) => {
    const scaleX = box.width / open.width;
    const scaleY = box.height / open.height;
    image.style.transform =
        `translate(${box.left - open.left}px, ${box.top - open.top}px) scale(${scaleX}, ${scaleY})`;
    // Rounding is scaled along with the image, so divide it back out to keep it even on screen.
    image.style.borderRadius = `${radius / scaleX}px / ${radius / scaleY}px`;
};

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mixBox = (a: Box, b: Box, t: number): Box => ({
    top: mix(a.top, b.top, t),
    left: mix(a.left, b.left, t),
    width: mix(a.width, b.width, t),
    height: mix(a.height, b.height, t),
});

/**
 * Animates a gallery image from its tile to nearly full screen. Clicking outside the
 * image, scrolling, or pressing Escape reverses the animation back into the tile.
 */
const Lightbox = ({ source, onClosed }: LightboxProps) => {
    const [openBox, setOpenBox] = useState<Box>(() => fullscreenBox(source));
    const [open, setOpen] = useState(false);
    const closing = useRef(false);
    const imageRef = useRef<HTMLImageElement>(null);
    const frame = useRef<number | null>(null);
    // Where the image currently is on screen and how rounded, so closing can start mid-opening.
    const current = useRef<{ box: Box; radius: number }>({ box: source.getBoundingClientRect(), radius: TILE_RADIUS });

    /** Moves the image from where it is now towards `target()`, re-read every frame. */
    const animate = useCallback((target: () => Box, toRadius: number, done?: () => void) => {
        const image = imageRef.current;
        if (!image) return;
        if (frame.current !== null) cancelAnimationFrame(frame.current);
        const from = current.current;
        const open = fullscreenBox(source);
        const start = performance.now();

        const step = (now: number) => {
            const t = Math.min(1, (now - start) / ANIMATION_MS);
            const eased = ease(t);
            const box = mixBox(from.box, target(), eased);
            const radius = mix(from.radius, toRadius, eased);
            current.current = { box, radius };
            placeOver(image, open, box, radius);
            if (t < 1) {
                frame.current = requestAnimationFrame(step);
            } else {
                frame.current = null;
                done?.();
            }
        };
        frame.current = requestAnimationFrame(step);
    }, [source]);

    /**
     * Shrinks back into the tile, re-measuring the tile every frame. The page is often still
     * scrolling while this runs (scrolling is one way to close), so aiming at where the tile
     * was when closing started would land in the wrong place.
     */
    const close = useCallback(() => {
        if (closing.current) return;
        closing.current = true;
        setOpen(false);
        animate(() => source.getBoundingClientRect(), TILE_RADIUS, onClosed);
    }, [animate, source, onClosed]);

    useEffect(() => () => {
        if (frame.current !== null) cancelAnimationFrame(frame.current);
    }, []);

    // Start over the tile (before the first paint), then grow to the open size.
    useLayoutEffect(() => {
        const image = imageRef.current;
        if (!image) return;
        placeOver(image, openBox, current.current.box, current.current.radius);
    }, []);

    useEffect(() => {
        setOpen(true);
        const open = fullscreenBox(source);
        animate(() => open, OPEN_RADIUS);
    }, [source, animate]);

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
        const onResize = () => {
            const image = imageRef.current;
            if (closing.current || !image) return;
            if (frame.current !== null) cancelAnimationFrame(frame.current);
            const open = fullscreenBox(source);
            current.current = { box: open, radius: OPEN_RADIUS };
            setOpenBox(open);
            placeOver(image, open, open, OPEN_RADIUS);
        };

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
        <div>
            <div
                className={`lightbox ${open ? 'open' : ''}`}
                style={{ '--lightbox-duration': `${ANIMATION_MS}ms` } as CSSProperties}
                onClick={close}
                role="dialog"
                aria-modal="true"
                aria-label={source.alt || 'Photo'}
            >
            </div>
            <img
                ref={imageRef}
                className="lightbox-image"
                src={source.currentSrc || source.src}
                alt={source.alt}
                // transformOrigin is set here as well as in the CSS: placeOver's maths depends on it.
                style={{ top: openBox.top, left: openBox.left, width: openBox.width, height: openBox.height, transformOrigin: '0 0' }}
                onClick={event => event.stopPropagation()}
            />
        </div>,
        document.body,
    );
};

export default Lightbox;
