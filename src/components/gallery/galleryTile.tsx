import { MouseEvent, useEffect, useRef, useState } from 'react';

import { Photo, photoSize } from '@data/albums';
import { TabSide } from '@/components/albums/albumTile';
import { useTouchScreen } from '@/components/revealTile/useTouchScreen';

interface GalleryTileProps {
    photo: Photo;
    /** Which side the details are uncovered on. */
    tabSide?: TabSide;
    /** True while this photo is shown in the lightbox, so the tile looks like it moved there. */
    inLightbox: boolean;
    onOpen: (image: HTMLImageElement) => void;
}

/**
 * A gallery photo that only loads once it nears the viewport, then fades in.
 *
 * Styled like the album tiles on the home page: hovering pulls the photo back from one side,
 * uncovering who is in it (links to their social media) underneath. Photos with nothing to
 * show stay put. Clicking the photo opens it in the lightbox.
 *
 * On touch screens the photo already fills the screen width, so the lightbox wouldn't enlarge
 * it: a tap opens and closes the details instead.
 */
const GalleryTile = ({ photo, tabSide = 'right', inLightbox, onOpen }: GalleryTileProps) => {
    const tileRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLImageElement>(null);
    const [inView, setInView] = useState(false);
    const [loaded, setLoaded] = useState(false);
    const [naturalRatio, setNaturalRatio] = useState<string>();

    useEffect(() => {
        const tile = tileRef.current;
        if (!tile) return;
        const observer = new IntersectionObserver(
            entries => {
                if (entries.some(entry => entry.isIntersecting)) {
                    setInView(true);
                    observer.disconnect();
                }
            },
            { rootMargin: '300px 0px' },
        );
        observer.observe(tile);
        return () => observer.disconnect();
    }, []);

    const onLoad = () => {
        const image = imageRef.current;
        if (image) setNaturalRatio(`${image.naturalWidth} / ${image.naturalHeight}`);
        setLoaded(true);
    };

    // The tile takes the photo's shape, known up front from the build-time size table. Only
    // images it can't cover (hosted elsewhere) fall back to a 3:2 placeholder until they load.
    const size = photoSize(photo);
    const knownRatio = size ? `${size.width} / ${size.height}` : undefined;
    const aspectRatio = knownRatio ?? naturalRatio ?? '3 / 2';

    const people = photo.people ?? [];
    const hasDetails = people.length > 0 || !!photo.description;
    const touchScreen = useTouchScreen();
    const [revealed, setRevealed] = useState(false);

    const onTileClick = (event: MouseEvent) => {
        // Links in the details open as usual, without closing the details behind them.
        if (!touchScreen || !hasDetails || (event.target as HTMLElement).closest('a')) return;
        setRevealed(open => !open);
    };

    return (
        <div
            ref={tileRef}
            className={`reveal-tile gallery-tile reveal-${tabSide} ${hasDetails ? 'revealable' : ''} ${revealed ? 'revealed' : ''}`}
            style={{ aspectRatio }}
            onClick={onTileClick}
        >
            {hasDetails && (
                <div className="reveal-tile-panel">
                    <div className="my-auto">
                        {photo.description && <p className="mb-2">{photo.description}</p>}
                        {people.length > 0 && (
                            <>
                                <h3 className="h6 small text-uppercase text-white-50 mb-2">In this photo</h3>
                                <ul className="list-unstyled mb-0">
                                    {people.map(person => (
                                        <li key={`${person.name}-${person.link}`} className="mb-2">
                                            <a href={person.link} target="_blank" rel="noopener noreferrer">
                                                {person.name}
                                                <i className="bi bi-box-arrow-up-right ms-1 small" aria-hidden />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        )}
                    </div>
                </div>
            )}
            <div className="reveal-tile-photo">
                {inView && (
                    <img
                        ref={imageRef}
                        className={`reveal-tile-image gallery-image ${loaded ? 'loaded' : ''} ${inLightbox ? 'in-lightbox' : ''}`}
                        src={photo.src}
                        alt={photo.alt ?? ''}
                        decoding="async"
                        onLoad={onLoad}
                        onClick={() => !touchScreen && loaded && imageRef.current && onOpen(imageRef.current)}
                    />
                )}
            </div>
        </div>
    );
};

export default GalleryTile;
