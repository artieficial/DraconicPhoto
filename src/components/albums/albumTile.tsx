import { useRef } from 'react';
import { Link } from 'react-router-dom';

import { Album, formatAlbumDate } from '@data/albums';
import { useSwipeReveal } from '@/components/revealTile/useSwipeReveal';

export type TabSide = 'left' | 'right';

interface AlbumTileProps {
    album: Album;
    /** Which side the name and date are uncovered on. */
    tabSide?: TabSide;
}

/**
 * Hovering the tile pulls the photo back from the chosen side (it keeps its rounded corners),
 * uncovering the album name and date underneath, and blurs and zooms the photo. On touch
 * screens a sideways swipe does the same (see useSwipeReveal).
 */
const AlbumTile = ({ album, tabSide = 'right' }: AlbumTileProps) => {
    const tileRef = useRef<HTMLAnchorElement>(null);
    const revealed = useSwipeReveal(tileRef, tabSide);

    return <Link
        ref={tileRef}
        to={`/album/${album.id}`}
        className={`reveal-tile revealable album-tile reveal-${tabSide} ${revealed ? 'revealed' : ''}`}
        aria-label={`${album.name}, ${formatAlbumDate(album)}`}
    >
        <div className="reveal-tile-panel" aria-hidden>
            <h2 className="h4 mb-1">{album.name}</h2>
            <p className="mb-0 text-white-50">{formatAlbumDate(album)}</p>
        </div>
        <div className="reveal-tile-photo">
            <img
                className="reveal-tile-image"
                src={album.cover}
                alt=""
                loading="lazy"
                style={{ objectPosition: `center ${album.coverOffset ?? 50}%` }}
            />
        </div>
    </Link>;
};

export default AlbumTile;
