import { RefObject, useEffect, useState } from 'react';

import type { TabSide } from '@/components/albums/albumTile';

/** How far (px) a finger has to travel sideways to count as a swipe. */
const MIN_SWIPE = 40;

/**
 * On touch screens, where there's no hover, a reveal tile's panel is opened and closed by
 * swiping across the tile: towards the panel's side opens it (right to left for a panel on
 * the right), the other way closes it. Mostly-vertical swipes are left alone, so the page
 * still scrolls. Returns whether the panel is open.
 */
export const useSwipeReveal = (tile: RefObject<HTMLElement | null>, side: TabSide, enabled = true) => {
    const [revealed, setRevealed] = useState(false);

    useEffect(() => {
        const element = tile.current;
        if (!element || !enabled) return;
        let start: { x: number; y: number } | null = null;

        const onStart = (event: TouchEvent) => {
            const touch = event.touches[0];
            start = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
        };
        const onEnd = (event: TouchEvent) => {
            if (!start) return;
            const touch = event.changedTouches[0];
            const dx = touch.clientX - start.x;
            const dy = touch.clientY - start.y;
            start = null;
            if (Math.abs(dx) < MIN_SWIPE || Math.abs(dx) < Math.abs(dy) * 1.5) return;
            setRevealed(side === 'right' ? dx < 0 : dx > 0);
        };
        const onCancel = () => { start = null; };

        element.addEventListener('touchstart', onStart, { passive: true });
        element.addEventListener('touchend', onEnd, { passive: true });
        element.addEventListener('touchcancel', onCancel, { passive: true });
        return () => {
            element.removeEventListener('touchstart', onStart);
            element.removeEventListener('touchend', onEnd);
            element.removeEventListener('touchcancel', onCancel);
        };
    }, [tile, side, enabled]);

    return revealed;
};
