import { PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from 'react';

const TRACK_PADDING = 4;
const MIN_THUMB = 40;

/**
 * A transparent scrollbar drawn over the page, replacing the browser's own (hidden in
 * index.css). The page still scrolls natively, so wheel, keyboard and touch scrolling are
 * unchanged; this only draws the thumb and handles dragging it or clicking the track.
 */
const Scrollbar = () => {
    const thumbRef = useRef<HTMLDivElement>(null);
    const drag = useRef<{ startY: number; startScroll: number } | null>(null);
    const [scrollable, setScrollable] = useState(false);
    const [dragging, setDragging] = useState(false);

    const measure = () => {
        const viewport = window.innerHeight;
        const total = document.documentElement.scrollHeight;
        const track = viewport - TRACK_PADDING * 2;
        const thumb = Math.max(MIN_THUMB, (track * viewport) / total);
        return { maxScroll: Math.max(0, total - viewport), maxThumb: Math.max(0, track - thumb), thumb, total, viewport };
    };

    useEffect(() => {
        let frame: number | null = null;
        const update = () => {
            frame = null;
            const thumb = thumbRef.current;
            if (!thumb) return;
            const { maxScroll, maxThumb, thumb: height, total, viewport } = measure();
            setScrollable(total > viewport + 1);
            const offset = maxScroll ? (window.scrollY / maxScroll) * maxThumb : 0;
            thumb.style.height = `${height}px`;
            thumb.style.transform = `translateY(${offset}px)`;
        };
        const schedule = () => { if (frame === null) frame = requestAnimationFrame(update); };

        // Page height changes as images load and routes change, not just on resize.
        const resize = new ResizeObserver(schedule);
        resize.observe(document.body);
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        schedule();
        return () => {
            resize.disconnect();
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
            if (frame !== null) cancelAnimationFrame(frame);
        };
    }, []);

    const onThumbDown = (event: ReactPointerEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = { startY: event.clientY, startScroll: window.scrollY };
        setDragging(true);
    };

    const onThumbMove = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (!drag.current) return;
        const { maxScroll, maxThumb } = measure();
        if (!maxThumb) return;
        const delta = ((event.clientY - drag.current.startY) / maxThumb) * maxScroll;
        window.scrollTo(0, drag.current.startScroll + delta);
    };

    const onThumbUp = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }
        drag.current = null;
        setDragging(false);
    };

    // Clicking the track (not the thumb) pages toward the click, like a native scrollbar.
    const onTrackDown = (event: ReactPointerEvent<HTMLDivElement>) => {
        const thumb = thumbRef.current?.getBoundingClientRect();
        if (!thumb) return;
        const direction = event.clientY < thumb.top ? -1 : 1;
        window.scrollBy({ top: direction * window.innerHeight * 0.9, behavior: 'smooth' });
    };

    return (
        <div
            className={`custom-scrollbar ${scrollable ? '' : 'hidden'} ${dragging ? 'dragging' : ''}`}
            aria-hidden
            onPointerDown={onTrackDown}
        >
            <div
                ref={thumbRef}
                className="custom-scrollbar-thumb"
                onPointerDown={onThumbDown}
                onPointerMove={onThumbMove}
                onPointerUp={onThumbUp}
                onPointerCancel={onThumbUp}
            />
        </div>
    );
};

export default Scrollbar;
