import { useEffect, useState } from 'react';

/** Phones and tablets: the main pointer can't hover. */
const QUERY = '(hover: none)';

/** Whether this is a touch screen, kept up to date (e.g. a tablet docking to a mouse). */
export const useTouchScreen = () => {
    const [touch, setTouch] = useState(() => window.matchMedia(QUERY).matches);
    useEffect(() => {
        const media = window.matchMedia(QUERY);
        const onChange = () => setTouch(media.matches);
        media.addEventListener('change', onChange);
        return () => media.removeEventListener('change', onChange);
    }, []);
    return touch;
};
